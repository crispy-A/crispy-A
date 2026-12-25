---
title: 项目介绍
updated: 2026-12-18
---

# 项目介绍

## 一句话

Crispy A 是一个 Go + React + PostgreSQL 的个人网站：当前有产品展示首页（MoDex / Duro）、MoDex 产品介绍页（`/works/modex`）、健康检查与单管理员 JWT 登录；Duro 产品页、登录页与后台 UI 尚未开始。简历由独立项目承载（见 [需求 0001](requirements/0001-resume-module.md)，moved）。

## 目标

- 作者的个人站点：公开展示（首页 + 产品详情页，后续文章）+ 单管理员后台。
- 首页承担「个人产品展厅」：MoDex → Duro 两件作品，按展签方式展示规格、截图和外链。
- 产品页承担单件作品的深入介绍：MoDex 产品页（`/works/modex`）覆盖四视图、AI、Local-first、工作区、设置与下载；Duro 产品页后续复用同一结构。
- 部署形态：阿里云 Linux，Docker Compose 跑 `db + api + web`，宿主机 Nginx 反代（`RELEASE.md`）。
- 质量底线：启动即校验配置、迁移自动执行、错误响应统一、集成测试覆盖鉴权链路。

## 非目标（当前）

- 多用户、角色管理、注册：`users.role` 只允许 `admin`（`backend/internal/database/migrations/0001_init.sql`）。
- 简历 / 实习经历：已迁至独立项目，不在本仓库展示。
- Duro 站内产品详情页与后台编辑 / CMS：首页与 MoDex 产品页当前均为静态内容（`frontend/src/content.ts`、`frontend/src/ModexPage.tsx`）。
- 登录限流 / 验证码、找回密码、改密（见 [STATUS.md](STATUS.md) Open Items）。
- CI 与监控埋点。

> 以上非目标是从代码与文档推断的；如有出入，改这里并在 `STATUS.md` 记一条。

## 技术选型

| 层 | 选型 | 为什么 / 记录 |
|---|---|---|
| 后端 | Go 1.27、chi v5、slog | 理由未成文。已知约束：`cmd/server` 只装配，分层单向依赖（[architecture.md](architecture.md)） |
| 数据访问 | pgx v5 + pgxpool | 理由未成文；连接池参数在 `backend/internal/database/db.go` |
| 鉴权 | golang-jwt v5（HS256）+ bcrypt cost 12 + 数据库 refresh 会话 | [ADR-0001](adr/0001-auth-model.md) |
| 迁移 | 内嵌 SQL + 自研迁移器 | [ADR-0002](adr/0002-migration-tool.md) |
| 前端 | React 19、TypeScript 7、Vite 8、原生 CSS | 首页 + MoDex 产品页；静态内容 + pathname 轻量路由（[ADR-0004](adr/0004-product-page-routing.md)）；无状态库；接口入口保留在 `frontend/src/api.ts` |
| 数据库 | PostgreSQL 17（本机便携版 17.9，容器 `postgres:17-alpine`） | 理由未成文 |
| 部署 | Docker Compose + Nginx，两种拓扑 | [runbooks/README.md](runbooks/README.md) |
| 文档 | 仓库内 Markdown + `AGENTS.md` + 校验脚本 | [ADR-0003](adr/0003-docs-system.md) |

「理由未成文」表示当初的选择理由没有被记录。下次需要触碰该依赖（升级、替换、新增同类依赖）时，先补一条 ADR 再动手。

## 版本与状态

- 版本 `0.1.0`（`backend/internal/httpapi/router.go` 的 `Version`、`frontend/package.json`）。
- 当前进度与下一步：[STATUS.md](STATUS.md)。
