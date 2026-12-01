---
title: ADR-0003 · 文档系统 —— 仓库内 Markdown + AGENTS.md + 校验脚本
status: accepted
date: 2026-11-30
updated: 2026-11-30
---

# ADR-0003：文档系统 —— 仓库内 Markdown + AGENTS.md + 校验脚本

- 状态：accepted（2026-11-30 用户确认方案默认项）
- 影响范围：根目录 `AGENTS.md`、`CLAUDE.md`、`docs/`、`scripts/docs-check.mjs`、`README.md`

## 背景

项目已有 README、RELEASE、deploy 文档，但：

- 没有给 agent 的入口文件；agent 每次会话从零读代码。
- 两条决策记录只存在于被 gitignore 的 `.ai-memory/`，不在版本库里。
- README 混合了人类快速开始与实现细节，且部分内容过期（如「没有 Dockerfile」）。
- 「正在做什么」「踩过的坑」没有任何持久化位置。

## 决策驱动因素

- Agent 能在新会话快速定位：命令、约束、当前状态。
- 决策有 append-only 的历史，不被静默改写。
- 文档腐烂可被检测。
- 不引入应用层（wiki / CMS），保持 Markdown + Git。

## 备选方案

| 选项 | 优势 | 劣势 |
|---|---|---|
| 维持现状，只补 README | 零成本 | 无 agent 入口；决策不入库；README 继续膨胀 |
| 外部 wiki / Notion / 文档站 | 界面友好 | 与代码分离，agent 读取成本高；需要同步；单人维护负担 |
| 全部塞进 AGENTS.md | 一个文件 | 研究表明仓库概览类内容对 agent 无效，且常驻上下文成本高 |
| 仓库内 `docs/` 分层 + 短 AGENTS.md + 校验脚本 | 渐进加载；可校验；与代码同版本 | 需要协议约束 agent 持续维护 |

## 决策

选择第四项：

- 分层：`README.md`（人）→ `AGENTS.md`（agent 常驻，≤150 行）→ `docs/`（按需）。
- 文档类型按可变性分开：ADR / 交接日志只追加；`docs/STATUS.md` 高频；overview / architecture 低频；requirements 版本化。
- Agent 权限：`docs/STATUS.md`、`docs/solutions/` 直接写；契约类文档先提议再落盘。
- `scripts/docs-check.mjs`（Node 零依赖）校验 frontmatter、内链、索引覆盖、引用的代码路径、过期。
- `CLAUDE.md` 只做一行桥接 `@AGENTS.md`，避免两份真相。

## 依据（行业调研，2026-11-30）

- AGENTS.md 开放格式：60k+ 仓库，Codex / Cursor / Copilot / Gemini / Jules / Amp / Zed / Claude Code 等 20+ 工具读取。https://agents.md/
- 有效性研究：上下文文件不显著提升任务成功率、推理成本 +20%；仓库概览无效，命令 / 非显然约束 / 验证步骤有效。https://arxiv.org/html/2602.11988 与 https://aaif.io/blog/writing-an-effective-agents-md
- ADR / MADR 格式：https://adr.github.io/madr/
- Claude Code 建议 CLAUDE.md < 200 行，只放读代码读不出的信息：https://code.claude.com/docs/en/best-practices
- Agent Skills 渐进加载（第三阶段可选）：https://agentskills.io/specification

## 子决策

- 架构图 `architecture.svg` 与生成脚本不入库，已删除；架构以 `docs/architecture.md` 文字为准。
- `design-drafts/` 暂时保留在工作区，不入库、不忽略；去向记入 `docs/STATUS.md` Open Items。
- 校验脚本用 Node 零依赖：复用前端环境，Git Bash 与 PowerShell 都可直接运行，避开 PowerShell 5.1 编码问题。
- 语言：正文中文、标识符英文；文件名 kebab-case。

## 后果

- 好：新会话读两个文件即可上手；决策与坑进入版本库；改名导致的幽灵引用能被脚本发现。
- 坏：每个任务多 2–5 分钟收尾；语义正确性无法校验，`updated` 只是提示；`.ai-memory/` 与 `docs/` 并存期间仍有写错地方的可能（脚本对前者新增决策记录会警告）。

## 重新考虑的条件

- 需要公开文档站：在此结构上加静态站点生成器并输出 `llms.txt`。
- 多人协作：把 `docs-check` 接入 CI，并要求 PR 同时更新文档。
- 不支持 AGENTS.md 的工具成为主力：补对应的桥接文件（如 `.cursor/rules`、Copilot 的 instructions 文件），仍只指向 `AGENTS.md`。

## 关联

- [AGENTS.md](../../AGENTS.md)「文档协议」
- [README.md](../../README.md)
