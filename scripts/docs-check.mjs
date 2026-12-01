#!/usr/bin/env node
// docs-check：校验项目文档，防止腐烂。零依赖，Node 18+。
// 用法（仓库根目录）：node scripts/docs-check.mjs
//
// 检查项：
//   1. docs/ 下每篇文档的 frontmatter 必填 title / updated（YYYY-MM-DD）；_templates/ 豁免
//   2. ADR：文件名 NNNN-kebab-title.md、编号连续、status 合法、superseded 指向存在的记录
//   3. Markdown 内链（相对路径）目标存在
//   4. 每篇文档都被索引提到（docs/README.md 或所在目录的 README.md）
//   5. 反引号里以仓库根为基准的路径（backend/...、docs/...、README.md ...）在磁盘上存在
//   6. 活文档 updated 超期（STATUS 30 天，其余 90 天；ADR 豁免）
//   7. AGENTS.md 不超过 200 行且提到 docs/STATUS.md 与 docs-check；CLAUDE.md 只做 @AGENTS.md 桥接
//   8. .ai-memory/project_memory.md 出现新的 Decision Record（决策写错了地方）
//
// 退出码：0 = 无错误（允许有警告）；1 = 有错误。
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = join(ROOT, 'docs');
const MAX_AGENTS_LINES = 200;
const STALE_DAYS = 90;
const STATUS_STALE_DAYS = 30;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ADR_STATUSES = new Set(['proposed', 'accepted', 'deprecated', 'superseded']);
const KNOWN_ROOT_FILES = new Set([
  'AGENTS.md', 'CLAUDE.md', 'README.md', 'RELEASE.md', 'compose.yaml', 'start.sh', 'stop.sh',
  '.gitignore', '.gitattributes', '.env.prod.example',
]);
const KNOWN_TOP_DIRS = ['backend', 'frontend', 'scripts', 'deploy', 'docs', 'design-drafts', '.ai-memory', '.artifacts'];
// 未入库的本地目录：引用可以，但提示「其他机器上不存在」
const LOCAL_ONLY_PREFIXES = ['design-drafts/', '.ai-memory/', '.artifacts/'];
// gitignore 的构建产物与环境文件：引用可以，不检查存在
const IGNORED_SEGMENT = /(^|\/)(node_modules|dist|bin)(\/|$)/;

const errors = [];
const warnings = [];
const rel = (p) => relative(ROOT, p).split(sep).join('/');
const fail = (file, msg) => errors.push(`${rel(file)}: ${msg}`);
const warn = (file, msg) => warnings.push(`${rel(file)}: ${msg}`);
const read = (file) => readFileSync(file, 'utf8');

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function parseFrontmatter(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!match) return null;
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].trim();
  }
  return data;
}

const daysSince = (dateStr) => (Date.now() - Date.parse(`${dateStr}T00:00:00Z`)) / 86_400_000;
const stripFragment = (target) => target.replace(/#.*$/, '');

// 把反引号里的文本解析成「以仓库根为基准的路径」；不是路径或不属于已知目录则返回 null
function repoPathCandidate(raw) {
  const candidate = raw.trim().replace(/:\d+(:\d+)?$/, '').replace(/#.*$/, '');
  if (!/^[A-Za-z0-9_.\-/]+$/.test(candidate) || /NNNN|[{}]/.test(candidate)) return null;
  const clean = candidate.replace(/^\.\//, '');
  const top = clean.split('/')[0];
  if (!KNOWN_TOP_DIRS.includes(top) && !KNOWN_ROOT_FILES.has(clean)) return null;
  return clean;
}

function skipExists(clean) {
  if (IGNORED_SEGMENT.test(clean)) return true;
  const base = clean.split('/').pop();
  return base.startsWith('.env') && !base.endsWith('.example');
}

// ---------- 收集文件 ----------
if (!existsSync(DOCS)) {
  console.error('docs/ not found');
  process.exit(1);
}
const docFiles = walk(DOCS).filter((f) => f.endsWith('.md'));
const isTemplate = (f) => rel(f).startsWith('docs/_templates/');
const liveDocs = docFiles.filter((f) => !isTemplate(f));
const rootFiles = [join(ROOT, 'README.md'), join(ROOT, 'AGENTS.md'), join(ROOT, 'CLAUDE.md')].filter(existsSync);
const checkable = [...liveDocs, ...rootFiles];

const linkRe = /\[[^\]]*\]\(([^)\s]+)\)/g;
const codeRe = /`([^`\n]+)`/g;
const indexMentions = new Set();

// ---------- 1. frontmatter ----------
for (const file of liveDocs) {
  const fm = parseFrontmatter(read(file));
  if (!fm) {
    fail(file, '缺少 frontmatter（需要 --- 包裹的 title / updated）');
    continue;
  }
  if (!fm.title) fail(file, 'frontmatter 缺少 title');
  if (!fm.updated || !DATE_RE.test(fm.updated)) fail(file, 'frontmatter 缺少 updated 或格式不是 YYYY-MM-DD');
  else if (Number.isNaN(Date.parse(fm.updated))) fail(file, `updated 不是合法日期：${fm.updated}`);
}

// ---------- 2. ADR ----------
const adrDir = join(DOCS, 'adr');
if (existsSync(adrDir)) {
  const adrNames = readdirSync(adrDir).filter((f) => f.endsWith('.md'));
  const numbered = [];
  for (const name of adrNames) {
    const file = join(adrDir, name);
    const match = name.match(/^(\d{4})-[a-z0-9-]+\.md$/);
    if (!match) {
      fail(file, 'ADR 文件名必须是 NNNN-kebab-title.md');
      continue;
    }
    const fm = parseFrontmatter(read(file)) || {};
    if (!ADR_STATUSES.has(fm.status)) fail(file, `ADR 的 status 必须是 ${[...ADR_STATUSES].join(' / ')}`);
    if (!fm.date || !DATE_RE.test(fm.date)) fail(file, 'ADR 的 frontmatter 缺少 date（YYYY-MM-DD）');
    if (fm.status === 'superseded') {
      const target = (fm['superseded-by'] || '').match(/(\d{4})/);
      if (!target) fail(file, 'superseded 的 ADR 需要在 frontmatter 写 superseded-by: ADR-NNNN');
      else if (!adrNames.some((n) => n.startsWith(`${target[1]}-`))) fail(file, `superseded-by 指向的 ADR-${target[1]} 不存在`);
    }
    numbered.push([Number(match[1]), file]);
  }
  numbered.sort((a, b) => a[0] - b[0]);
  numbered.forEach(([n, file], i) => {
    if (n !== i + 1) fail(file, `ADR 编号应为 ${String(i + 1).padStart(4, '0')}，实际 ${String(n).padStart(4, '0')}（须连续、不复用）`);
  });
}

// ---------- 3. 内链 + 索引提及（链接与反引号路径） ----------
for (const file of checkable) {
  const text = read(file);
  const isDocsIndex = basename(file) === 'README.md' && rel(file).startsWith('docs/');
  for (const m of text.matchAll(linkRe)) {
    const target = m[1];
    if (/^(https?:|mailto:|#|\/)/.test(target)) continue;
    let decoded = target;
    try {
      decoded = decodeURIComponent(stripFragment(target));
    } catch {
      fail(file, `链接无法解析：${target}`);
      continue;
    }
    const abs = resolve(dirname(file), decoded);
    if (!existsSync(abs)) fail(file, `链接目标不存在：${target}`);
    if (isDocsIndex) indexMentions.add(rel(abs));
  }
  if (isDocsIndex) {
    for (const m of text.matchAll(codeRe)) {
      const raw = m[1].trim().replace(/:\d+$/, '');
      if (!/^[A-Za-z0-9_.\-/]+$/.test(raw)) continue;
      const r = rel(resolve(dirname(file), raw));
      if (r.startsWith('docs/')) indexMentions.add(r);
    }
  }
}

// ---------- 4. 索引覆盖 ----------
for (const file of docFiles) {
  const r = rel(file);
  if (r.endsWith('/README.md')) continue;
  if (!indexMentions.has(r)) fail(file, '未被索引：docs/README.md（或所在目录的 README.md）没有提到它');
}

// ---------- 5. 反引号里的仓库路径 ----------
const seen = new Set();
for (const file of checkable) {
  for (const m of read(file).matchAll(codeRe)) {
    const clean = repoPathCandidate(m[1]);
    if (!clean) continue;
    const key = `${file}|${clean}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (skipExists(clean)) continue;
    if (existsSync(join(ROOT, clean))) continue;
    if (LOCAL_ONLY_PREFIXES.some((p) => clean.startsWith(p))) warn(file, `引用了未入库的本地路径（其他机器上不存在）：${clean}`);
    else fail(file, `引用的仓库路径不存在：${clean}`);
  }
}

// ---------- 6. 过期 ----------
for (const file of liveDocs) {
  const fm = parseFrontmatter(read(file)) || {};
  if (!DATE_RE.test(fm.updated || '')) continue;
  const r = rel(file);
  if (r.startsWith('docs/adr/')) continue;
  const limit = r === 'docs/STATUS.md' ? STATUS_STALE_DAYS : STALE_DAYS;
  const days = daysSince(fm.updated);
  if (days > limit) warn(file, `已 ${Math.floor(days)} 天未更新（活文档上限 ${limit} 天）；确认内容仍正确后把 updated 改为今天`);
  else if (days < 0) fail(file, `updated 是未来日期：${fm.updated}`);
}

// ---------- 7. AGENTS.md / CLAUDE.md ----------
const agentsPath = join(ROOT, 'AGENTS.md');
if (!existsSync(agentsPath)) fail(agentsPath, '缺少 AGENTS.md');
else {
  const text = read(agentsPath);
  const lines = text.split(/\r?\n/).length;
  if (lines > MAX_AGENTS_LINES) fail(agentsPath, `有 ${lines} 行，超过 ${MAX_AGENTS_LINES}；常驻上下文越长越不被遵守，把细节移到 docs/`);
  for (const must of ['docs/STATUS.md', 'docs-check']) {
    if (!text.includes(must)) fail(agentsPath, `必须提到 ${must}`);
  }
}
const claudePath = join(ROOT, 'CLAUDE.md');
if (existsSync(claudePath) && !read(claudePath).includes('@AGENTS.md')) fail(claudePath, '只应包含 @AGENTS.md 桥接');

// ---------- 8. 私有记忆里的决策漂移 ----------
const memoryPath = join(ROOT, '.ai-memory', 'project_memory.md');
if (existsSync(memoryPath)) {
  const count = (read(memoryPath).match(/^## Decision Record/gm) || []).length;
  if (count > 2) warn(memoryPath, `有 ${count} 条 Decision Record（其中 2 条已迁入 docs/adr/）；新决策应写入 docs/adr/ 并标 status`);
}

// ---------- 输出 ----------
for (const e of errors) console.log(`ERROR ${e}`);
for (const w of warnings) console.log(`WARN  ${w}`);
console.log(`docs-check: ${errors.length} errors, ${warnings.length} warnings, ${checkable.length} files checked`);
process.exit(errors.length ? 1 : 0);
