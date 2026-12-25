# AGENTS.md — 编码 agent 操作手册

Crispy A：Go + React + PostgreSQL 的个人网站。当前有产品展示首页（MoDex / Duro）、MoDex 产品介绍页 `/works/modex`、健康检查、单管理员 JWT 登录；Duro 产品页、登录页与后台 UI 未开始。首页内容在 `frontend/src/content.ts`，产品页内容在 `frontend/src/ModexPage.tsx`，当前不依赖后端。路由为 pathname 轻量路由（ADR-0004），新增页面需同步 `App.tsx` 路由表。
本文件只放「读代码读不出来」的信息；背景知识按需读 `docs/`，见文末「文档地图」。文档系统的设计与依据：`docs/adr/0003-docs-system.md`。

## 命令

本机 Windows：README 用 PowerShell，终端可能是 Git Bash，两种写法都给。Go 在 `D:\crispy\tools\go\bin`；PostgreSQL 17.9 便携版在 `D:\crispy\tools\pgsql\bin`，数据目录 `D:\crispy\pgdata`；Node 已安装（前端需要 Node 20+，以 `node --version` 为准）。

| 用途 | PowerShell | Git Bash |
|---|---|---|
| Go 入 PATH | `$env:PATH = "D:\crispy\tools\go\bin;$env:PATH"` | `export PATH="/d/crispy/tools/go/bin:$PATH"` |
| 启动 / 停止 / 查看数据库 | `powershell -File scripts/db.ps1 start` / `stop` / `status` | 同左 |
| 编译 / 静态检查 / 单测 | `cd backend; go build ./...; go vet ./...; go test ./...` | 同左 |
| 集成测试（真实 PG） | `$env:TEST_DATABASE_URL = 'postgres://crispy:***@127.0.0.1:5432/crispy_a?sslmode=disable'; go test ./... -v` | `TEST_DATABASE_URL='...' go test ./... -v` |
| 跑单个测试 | `cd backend; go test ./internal/auth -run TestLoginRefreshLogout -v` | 同左 |
| 启动后端 | `cd backend; go run ./cmd/server`（读 `backend/.env`，监听 :8080） | 同左 |
| 前端开发 / 构建 | `cd frontend; npm run dev` / `npm run build`（= `tsc -b && vite build`） | 同左 |
| 接口冒烟 | 后端已启动且导出 `ADMIN_EMAIL` / `ADMIN_PASSWORD`：`powershell -File scripts/smoke-test.ps1` | 同左 |
| 文档校验 | `node scripts/docs-check.mjs`（根目录运行） | 同左 |
| Docker 整栈（Linux） | `./start.sh` / `./stop.sh --status`；本机验证：`docker compose --env-file .env.test --profile web up -d --build` | 同左 |

- 未设置 `TEST_DATABASE_URL` 时集成测试**跳过而非失败**：`go test` 全绿不代表数据库路径被验证过。
- 本机 8080 / 5432 已被开发服务占用，Docker 验证走 `.env.test` 的 18080 / 18081。
- 便携版 PostgreSQL 不含 `psql` / `pg_dump`。
- `GOPROXY` 已指向 goproxy.cn；Docker 构建同样走 goproxy.cn。

## 环境坑（已踩过，别再踩）

- Windows PowerShell 5.1 把无 BOM 的 UTF-8 当 ANSI 解析：`scripts/*.ps1` 必须纯 ASCII，中文注释可能吞掉下一行。见 `docs/solutions/powershell-51-utf8-without-bom.md`。
- Windows 编辑器写入 UTF-8 BOM 会让 `.env` 解析失败：`backend/internal/config/config.go` 的 `loadDotEnv` 已去 BOM，新增读文件逻辑照做。见 `docs/solutions/dotenv-utf8-bom.md`。
- PowerShell 调 `curl.exe` 双引号易被吞：用 `Invoke-RestMethod` 或 `--data-binary '@file'`。
- Vite 代理写死 `127.0.0.1:8080`（`frontend/vite.config.ts`），改 `HTTP_ADDR` 要同步改。
- `refresh` 失败时不要清 cookie：并发 refresh 中失败的一方可能晚于成功响应到达，会把刚轮换的会话登出。见 `docs/solutions/refresh-401-must-not-clear-cookie.md`。
- 复制 `backend/.env.example` / `.env.prod.example` 后不改占位值，服务会拒绝启动（`change-me` 等），这是刻意的。见 `docs/solutions/reject-template-config-values.md`。

## 架构约束

- 依赖单向：`cmd/server` 只做装配；`httpapi` → `auth` → `database`；`auth` 不得依赖 `httpapi`。
- 所有 SQL 参数化；账号与会话的 SQL 只在 `backend/internal/auth/store.go`。
- 迁移放 `backend/internal/database/migrations/`，文件名 `NNNN_name.sql` 递增，只向上，文件头写回滚 SQL；服务启动时自动执行。
- API 错误统一 `{"error":{"code","message"}}`：code 英文给程序，message 中文给用户（`backend/internal/httpapi/respond.go`）。
- 鉴权：access token 为 HS256 JWT 15 分钟，放 `Authorization: Bearer`；refresh token 为 32 字节随机数，HttpOnly cookie `Path=/api/auth`，每次刷新事务内轮换，库中只存 SHA-256。设计理由：`docs/adr/0001-auth-model.md`。
- CORS 方法白名单当前只有 GET / POST / OPTIONS（`backend/internal/httpapi/router.go:28`）；新增 PUT / PATCH / DELETE 路由时同步改。
- 前端只通过 `frontend/src/api.ts` 访问接口，用相对路径，不写死后端地址。
- `/api/health` 在数据库不可达时返回 503，不要当 liveness 用于自动重启。

## 验证清单（任务结束前逐项跑）

1. 后端改动：`go build ./... && go vet ./... && go test ./...`；涉及数据库时设 `TEST_DATABASE_URL` 再跑一次。
2. 前端改动：`cd frontend && npm run build`。
3. 接口改动：启动后端后跑 `scripts/smoke-test.ps1`。
4. 文档改动：`node scripts/docs-check.mjs`。
5. 如实报告哪些跑了、哪些没跑、结果是什么。

## 文档协议

- 会话开始：读 `docs/STATUS.md` → 本任务相关的 requirement / ADR → 再看代码。
- 出现「用 X 还是 Y」的分叉（含隐含的「就用 X 吧」）：先写 `docs/adr/` 下的新记录（status: proposed）给用户确认，再实现。
- 新需求：先起草 `docs/requirements/` 下的记录（目标 / 非目标 / 方案 / 验收标准 / 验证命令），用户批准后实现。
- 任务结束：`docs/STATUS.md` 追加交接条目（做了什么 / 验证证据 / 未完成 / 下一步）；踩了非显然的坑写 `docs/solutions/`；结构变了提议更新 `docs/architecture.md`。
- 权限：`docs/STATUS.md`、`docs/solutions/` 可直接写；`docs/overview.md`、`docs/architecture.md`、`docs/requirements/`、`docs/adr/` 先给 diff 提议，确认后落盘。已 accepted 的 ADR 不改，只新增 supersede。
- 漂移判据：只读文档的新 agent 会不会做错东西？会 → 必须修文档；暂不修 → 记入 STATUS 的 Open Items。
- 决策与方案只写 `docs/`，不写 `.ai-memory/`（私有草稿，不入库）。
- 写作约定：正文中文、标识符英文；文件名 kebab-case；frontmatter 必填 `title` / `updated`；模板在 `docs/_templates/`。

## 文档地图

| 想知道 | 读 |
|---|---|
| 项目做什么、边界、技术选型 | `docs/overview.md` |
| 模块边界、请求流、数据模型 | `docs/architecture.md` |
| 现在做到哪、下一步、卡住什么 | `docs/STATUS.md` |
| 某个模块的需求与验收标准 | `docs/requirements/` |
| 为什么这样选、放弃了什么 | `docs/adr/` |
| 某类错误怎么解 | `docs/solutions/README.md` |
| 部署、发版、回滚、备份 | `docs/runbooks/README.md` |
| 给人看的快速开始 | `README.md` |
