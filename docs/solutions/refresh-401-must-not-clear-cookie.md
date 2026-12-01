---
title: refresh 失败时不要清 cookie
updated: 2026-11-30
tags: [auth, refresh, cookie, concurrency]
---

# refresh 失败时不要清 cookie

- 修复日期：2026-11-25（提交 `aa05fbd`）

## 症状

页面并发发出多个 `POST /api/auth/refresh`（多标签页、React StrictMode 双发、多个组件各自拉数据）。轮换机制下只有一个成功，其余返回 401。若失败分支顺手清掉 refresh cookie，就会把刚轮换成功的新会话一起踢掉，用户被莫名登出。

## 根因

响应到达顺序不确定：失败请求的「清 cookie」响应可能晚于成功请求的「设新 cookie」响应到达浏览器。

## 解法

`backend/internal/httpapi/auth_handlers.go` 的 `refresh`：`ErrInvalidRefreshToken` 分支只返回 401，不碰 cookie。cookie 只在 `logout` 时清除。代码注释已说明原因。

## 验证

- `cd backend && go test ./internal/auth -run TestLoginRefreshLogout -v`（需 `TEST_DATABASE_URL`）：覆盖「旧 token 必须被拒绝」与「登出后被拒绝」。
- 手工：并发两个 refresh，一个 200 一个 401，之后浏览器仍能继续刷新。

## 适用范围

任何「一次成功、其余失败」的并发请求模式下的有状态 cookie 操作。前端侧配套要求：refresh 单飞（single-flight）并限制重试；refresh 失败由前端决定是否跳转登录，而不是等服务端清 cookie。
