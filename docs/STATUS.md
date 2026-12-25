---
title: 当前状态
updated: 2026-12-18
---

# 当前状态

> 每次任务开始读这里，结束前在「交接日志」追加一条。Open Items 解决后删掉对应行。全文保持 ≤ 120 行。

## 进行中

- 无进行中的编码任务。
- 首页已落地 React（[需求 0002](requirements/0002-homepage.md)，accepted）；MoDex 产品介绍页 `/works/modex` 已落地（[需求 0003](requirements/0003-modex-page.md)、[ADR-0004](adr/0004-product-page-routing.md)）。Duro 产品页、登录页与后台 UI 未开始。
- 简历方向已由独立项目承载；本仓库的需求 0001 已标 moved。

## 下一步（待用户定）

1. Duro 产品页：复用 `/works/*` 路由与产品页结构，补充 Duro 截图与规格。
2. 登录限流（按 IP + 账号）与审计日志。
3. CI：`go vet` + `go test` + `npm run build` + `node scripts/docs-check.mjs`。
4. 需要单二进制部署时，用 `embed` 把前端产物打进 Go 服务。
5. 首页内容如需在线编辑，再评估后台 / CMS；当前保持静态 `content.ts` / `ModexPage.tsx`。

## Open Items

- [ ] `design-drafts/resume/` 是否入库（约 2.3 MB 截图）——暂时保留在工作区，不入库、不忽略；`design-drafts/homepage/` 已作为设计稿入库（评审截图已忽略）。
- [ ] Duro 产品详情页未做；MoDex 已有 `/works/modex`。
- [ ] 两套部署拓扑并存（宿主机 Nginx 托管 dist → 8080；`web` 容器 → 8081），`deploy/README.md` 推荐前者、`start.sh` / `RELEASE.md` 使用后者，文档未明确推荐哪种。
- [ ] 登录接口没有限流 / 验证码。
- [ ] 没有改密、找回密码（管理员密码创建后只能直接更新 `users.password_hash`）；refresh token 未实现「重放即全量撤销」。
- [ ] `sessions` 表无清理：过期 / 撤销的会话永久留存。
- [ ] 没有 CI、没有生产监控埋点。
- [ ] 前端尚未做登录页与后台 UI，refresh 接入时需单飞并限制重试。

## 已知限制（设计层面，不打算近期改）

- 迁移只向上，无自动回滚；发布前必须备份（`RELEASE.md`）。
- access token 登出后最多 15 分钟内仍有效（[ADR-0001](adr/0001-auth-model.md)）。

## 交接日志（只追加，新的在上）

### 2026-12-18 · 发版 v0.1.0（MoDex 产品页）· agent

- 发布：本地 `92b2a3d`（tag `v0.1.0`）已推送到 origin；服务器 `/data/crispy-A` 快进到 `92b2a3d`。
- 备份：`/data/backups/crispy-2026-12-25-1611.dump`（服务器时间，`test -s` 通过）。
- 部署：本次只改前端与文档，只重建并启动 `web` 容器（新 `crispy-a-web:latest`，ID `1e67578b4782`）；`api` 未重建（backend 相对 `03eea2c` 无 diff，保持健康）。
- 验证：`./stop.sh --status` → 3/3 running healthy；`http://127.0.0.1:8081/api/health` ok；公网 `http://121.199.58.143/works/modex` 200，页面 JS `index-CLTRopZx.js` 含产品页内容且 `/assets/live-_7TN8IyW.webp` 200；公网 `/api/health` 200。
- 未完成：公网浏览器自动化导航超时，未完成公网交互验证（本地浏览器已验证）；登录接口本次未回测。
- 回滚点：代码 `03eea2c`；旧镜像 `crispy-a-web:prev-20261218`、`crispy-a-api:prev-20261218`。

### 2026-12-18 · MoDex 产品介绍页（需求 0003）· agent

- 做了什么：阅读 MoDex v1.3.0（README / Release Notes / 截图），新增 `/works/modex` 产品页（四视图切换、AI、Local-first、Workspace、Details、Release / 下载）；新增 `ModexPage.tsx` / `modex.css` / `chrome.tsx` / `useReveal.ts`，抽取共用 Nav / Footer；`App.tsx` 增加 pathname 轻量路由与 hash 锚点滚动；首页 MoDex 展签同步 v1.3.0 / 283 unit · 239 E2E 并加「产品介绍 →」；MoDex 截图转 WebP 存入 `frontend/src/assets/modex/`；新增需求 0003 与 ADR-0004；同步 overview / architecture / README / AGENTS。
- 验证：`cd frontend && npm run build` 通过（36 modules）；`node scripts/docs-check.mjs` → 0 errors / 0 warnings（21 files）；浏览器 1440×900 / 1024 / 768 / 390 检查，无横向溢出、图片全部加载、四视图切换（点击 + 方向键）与首页入口 / 锚点正常；`go build ./... && go vet ./... && go test ./...` 通过（后端未改）。
- 未完成：Duro 产品页；登录页 / 后台 UI；CI。
- 下一步：用户确认页面与路由方案；继续 Duro 产品页 / CI。

### 2026-12-02 · 首页落地 React（需求 0002）· agent

- 做了什么：按 `design-drafts/homepage/` 落地 React 首页；只展示 MoDex → Duro，ACM 不展示；新增 `frontend/src/content.ts`、`frontend/src/assets/`，替换 `App.tsx` / `styles.css` / `index.html`；移除 API 状态灯与版本号；需求 0001 标 moved，新增需求 0002；同步 README / overview / architecture / AGENTS。
- 验证：`cd frontend && npm run build` 通过（tsc + vite，20 modules）；`node scripts/docs-check.mjs` → 0 errors / 0 warnings；浏览器 1440×900 / 1024 / 768 / 390×844 检查，无横向溢出，无控制台报错，图片全部加载，页面无 ACM 文案；`prefers-reduced-motion` 下内容可见。`go build/vet/test` 通过（后端未改）。
- 未完成：产品详情页；登录页 / 后台 UI；CI。
- 下一步：产品详情页做路由 ADR；补 CI；继续登录限流与审计日志。

### 2026-12-02 · 首页设计稿（Klein Blue Gallery）· agent

- 做了什么：新增 `design-drafts/homepage/`（`index.html`、README、MoDex / ACM / Duro 本地截图与噪点纹理）；定位为个人产品展厅，含 Hero、Selected works、Practice、Signals、Contact；移除脚手架 API 状态灯与版本号；未改 `frontend/`、`backend/`。
- 验证：1440×900 与 390×844 浏览器检查，无横向溢出、无控制台报错、图片全部加载；`node scripts/docs-check.mjs` → 0 errors / 0 warnings / 17 files。`npm run build` 未跑（未改前端代码）。
- 未完成：React 落地待确认；需求 0002 与 0001 moved 未落盘；产品详情页需另立需求与路由 ADR。
- 下一步：用户确认方向后写需求 0002，替换 `frontend/src/App.tsx` / `styles.css`，新增静态内容数据文件。

### 2026-11-30 · 文档系统 P1 + P2 · agent

- 做了什么：新增 `AGENTS.md`（命令 / 环境坑 / 约束 / 验证清单 / 文档协议 / 文档地图）、`CLAUDE.md` 桥接、`docs/`（索引、overview、architecture、需求 0001 草案、ADR 0001–0003、solutions ×4、runbooks 索引、模板 ×4）、`scripts/docs-check.mjs`；README 更新目录树、加文档导航，鉴权 / 数据库细节迁到 `architecture.md`，已知限制 / 下一步迁到本文件；删除 `.artifacts/arch/` 下的架构图与生成脚本（未入库文件，按用户决定不纳入版本控制）。
- 验证：`node scripts/docs-check.mjs` → 0 errors / 0 warnings / 17 files；负向测试（临时坏链接、幽灵路径、ADR 跳号、未索引文档）→ 5 errors 全部命中，清理后恢复 0。`go build/vet/test` 与 `npm run build` 未跑：本次未改 Go / TS 代码。
- 未完成：简历模块方向待选；`design-drafts/` 去向待定。
- 下一步：用户审阅 `docs/`；选定简历方向后写 ADR-0004，并把需求 0001 置为 accepted。
