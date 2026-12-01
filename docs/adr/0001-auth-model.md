---
title: ADR-0001 · 鉴权模型 —— JWT access + 数据库轮换 refresh
status: accepted
date: 2026-11-25
updated: 2026-11-30
---

# ADR-0001：鉴权模型 —— JWT access + 数据库轮换 refresh

- 状态：accepted
- 日期：2026-11-25（迁自 `.ai-memory/project_memory.md`，2026-11-30 入库）
- 影响范围：`backend/internal/auth/`、`backend/internal/httpapi/auth_handlers.go`、`backend/internal/httpapi/middleware.go`、`backend/internal/database/migrations/0001_init.sql` 的 `sessions` 表

## 背景

单管理员个人站点，需要可撤销、可轮换、对 XSS 相对安全的登录态。

## 决策驱动因素

- 登出即失效。
- token 被窃取后的暴露面要小。
- 个人站点，实现复杂度要可控。

## 备选方案

| 选项 | 优势 | 劣势 | 复杂度 |
|---|---|---|---|
| 仅 JWT access（localStorage） | 实现最简 | 无法撤销；XSS 可窃取 | 低 |
| JWT access + 无状态 refresh JWT | 无数据库会话 | 无法撤销、无法轮换 | 中 |
| JWT access + 数据库 refresh 轮换 | 可撤销、可轮换、token 只存哈希 | 需要 `sessions` 表与并发处理 | 中 |

## 决策

选择第三项：access token 为 HS256 JWT，15 分钟；refresh token 为 32 字节随机数，7 天，只存 SHA-256 哈希，HttpOnly + SameSite=Lax + `Path=/api/auth` cookie，每次刷新在事务内轮换。

理由：个人站点也要能登出即失效；refresh 只走 `/api/auth` 路径，减少暴露面。

## 后果

- 好：登出即撤销会话；数据库泄露无法直接复用 token；cookie 不暴露给脚本。
- 坏：access token 在 15 分钟内仍有效（无状态）；未做「重放即全量撤销」；前端接入时需对 refresh 做单飞并限制重试。
- 配套实现：bcrypt cost 12；账号不存在时也执行一次等价耗时校验（`backend/internal/auth/service.go`）；refresh 失败不清 cookie（[refresh 401 不清 cookie](../solutions/refresh-401-must-not-clear-cookie.md)）。

## 重新考虑的条件

需要多用户 / OAuth，或要求登出立即失效 access token 时，改为服务端 session 或引入 token version 校验。

## 关联

- [architecture.md](../architecture.md)「关键不变量」
- [ADR-0002](0002-migration-tool.md)（同一天记录的迁移方案）
