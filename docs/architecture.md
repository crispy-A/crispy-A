---
title: 架构
updated: 2026-12-18
---

# 架构

## 分层与依赖方向

```
cmd/server/main.go   装配：配置 → 连接池 → 迁移 → 管理员种子 → 路由 → 监听 → 优雅退出
internal/httpapi     路由、中间件、处理器、错误响应        ──依赖──▶  internal/auth
internal/auth        业务规则：登录 / 刷新 / 登出 / 种子管理员、JWT 签发校验、bcrypt
internal/database    pgx 连接池 + 内嵌迁移器（auth 经 pool 使用）
internal/config      环境变量加载与启动校验（被 main 使用）
```

规则：单向依赖；`auth` 不知道 HTTP；`httpapi` 不写 SQL。

## 后端目录

| 路径 | 职责 |
|---|---|
| `backend/cmd/server/main.go` | 启动顺序与信号处理；`ReadHeaderTimeout` 等超时也在这里 |
| `backend/internal/config/config.go` | 全部环境变量、默认值、校验规则 |
| `backend/internal/database/db.go` | pgxpool 参数：Max 10 / Min 1 / 连接寿命 1h |
| `backend/internal/database/migrate.go` | advisory lock、按文件名排序、单文件单事务 |
| `backend/internal/auth/token.go` | HS256 签发与解析（限定算法、校验 issuer、2s 时钟余量） |
| `backend/internal/auth/service.go` | 登录 / 刷新 / 登出 / `EnsureAdmin`；账号不存在时等耗时校验 |
| `backend/internal/auth/store.go` | users / sessions 的全部 SQL；`RotateSession` 事务 + `FOR UPDATE` |
| `backend/internal/httpapi/router.go` | 中间件链与路由表 |
| `backend/internal/httpapi/auth_handlers.go` | 登录 / 刷新 / 登出 / me；refresh cookie 设置 |
| `backend/internal/httpapi/middleware.go` | 访问日志、recoverer、`requireAuth` |
| `backend/internal/httpapi/respond.go` | `writeJSON` / `writeError` / `decodeJSON`（1MB 上限、拒绝未知字段） |

## 前端目录

| 路径 | 职责 |
|---|---|
| `frontend/src/App.tsx` | pathname 路由（`/`、`/works/modex`、404）、首页、hash 锚点滚动、reveal / 指针视差 |
| `frontend/src/ModexPage.tsx` | MoDex 产品介绍页：四视图切换、AI、Local-first、工作区、设置、下载与版本记录 |
| `frontend/src/chrome.tsx` | 共用 `Nav` / `Footer`（首页与产品页） |
| `frontend/src/useReveal.ts` | `.reveal` 进入视口显现的共用 hook |
| `frontend/src/content.ts` | 首页静态内容：项目、规格、链接、仓库、SkillHub 技能、原则、跑马灯；MoDex 带 `path` |
| `frontend/src/assets/` | Duro 图标、噪点纹理；`assets/modex/` 下为 MoDex v1.3 截图（WebP）与应用图标 |
| `frontend/src/api.ts` | 预留的接口入口（`getHealth`）；当前页面不调用 |
| `frontend/src/styles.css` | Klein Blue 设计令牌、首页布局、CSS 3D、动效与响应式 |
| `frontend/src/modex.css` | 产品页专属布局、四视图、下载卡与响应式 |
| `frontend/vite.config.ts` | `/api` 代理到 `127.0.0.1:8080` |

## 请求流

中间件顺序（`backend/internal/httpapi/router.go`）：`RequestID → RealIP → requestLogger → recoverer → CORS → 路由`。

首页与 MoDex 产品页是静态内容，不请求后端；`/api/health` 仍保留给部署探针与后续后台。

站点路由（[ADR-0004](adr/0004-product-page-routing.md)）：`/` → 首页，`/works/modex` → MoDex 产品页，其余 → 404。由 `App.tsx` 读取 `window.location.pathname` 分发；站内链接为普通 `<a>`，依赖 Nginx `try_files $uri /index.html` 回落（`frontend/nginx.conf`、`deploy/nginx-host.conf` 已配置；`web` 容器由容器内 Nginx 处理）。

| 方法 | 路径 | 鉴权 | 处理 |
|---|---|---|---|
| GET | `/api/health` | 无 | ping 数据库（2s 超时），失败返回 503 + `database: down` |
| POST | `/api/auth/login` | 无 | 查用户（不区分大小写）→ bcrypt 校验 → 写 session → 签 access → 写 refresh cookie |
| POST | `/api/auth/refresh` | refresh cookie | 事务内作废旧 session、写新 session → 新 access + 新 cookie；失败不清 cookie |
| POST | `/api/auth/logout` | refresh cookie | 撤销 session、清 cookie，204；无 cookie 时幂等 |
| GET | `/api/admin/me` | Bearer | 解析 JWT → 按 `sub` 读最新用户信息 |

鉴权设计的理由与取舍：[ADR-0001](adr/0001-auth-model.md)。

## 数据模型（`backend/internal/database/migrations/0001_init.sql`）

- `users(id, email, password_hash, role, created_at, updated_at)`；唯一索引建立在 `lower(email)` 上，登录查询也用 `lower(email)`。
- `sessions(id, user_id → users ON DELETE CASCADE, token_hash bytea UNIQUE, expires_at, created_at, revoked_at)`；只存 refresh token 的 SHA-256。
- `schema_migrations(version, applied_at)`。

迁移器约定：[ADR-0002](adr/0002-migration-tool.md)。

## 关键不变量

- refresh token 明文只出现在 cookie 里，库中只有哈希；每次刷新必须轮换，旧 token 立即失效。
- access token 无状态：登出后最多 15 分钟内仍有效（已知取舍）。
- 账号不存在与密码错误的响应不可区分，耗时也基本一致。
- `refresh` 失败不清 cookie（并发竞态，见 [refresh 失败时不要清 cookie](solutions/refresh-401-must-not-clear-cookie.md)）。
- 管理员只在 `users` 表为空时创建一次。

## 部署拓扑

两种并存，见 [runbooks/README.md](runbooks/README.md)：宿主机 Nginx 托管 `frontend/dist` 并反代 `/api` 到 api 容器 8080；或启用 `web` 容器（Nginx 托管前端并反代 `/api`），宿主机只反代到 8081。
