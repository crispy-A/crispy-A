---
title: 启动时拒绝模板占位配置
updated: 2026-11-30
tags: [config, security, deployment]
---

# 启动时拒绝模板占位配置

- 修复日期：2026-11-25（提交 `aa05fbd`）

## 症状

把 `backend/.env.example` 或 `.env.prod.example` 复制为 `.env` / `.env.prod` 后忘记改 `JWT_SECRET` / `ADMIN_PASSWORD`，服务在示例凭据下「正常」启动。

## 根因

示例模板里的值若可直接使用，就会被原样带上线；仅靠文档提醒不可靠。

## 解法

`backend/internal/config/config.go`：

- 模板里的 `JWT_SECRET`、`ADMIN_EMAIL`、`ADMIN_PASSWORD` 故意留空；
- 启动校验：`JWT_SECRET` ≥ 32 字符；`ADMIN_PASSWORD` 10–72 字节（bcrypt 限制）；`ADMIN_EMAIL` 与 `ADMIN_PASSWORD` 成对；
- `isTemplateValue` 拒绝含 `change-me` / `changeme` / `replace-with` / `your-secret` / `your-password` 的值。

任何一项不合法直接启动失败，避免带病运行。

## 验证

- `cd backend && go test ./internal/config -v`：`TestIsTemplateValue` 覆盖占位值与安全值。
- 手工：`JWT_SECRET=change-me-please go run ./cmd/server` 应看到明确错误后退出。

## 适用范围

新增任何密钥类配置项时，同时加：长度 / 格式校验 + 模板值拒绝 + 模板文件（`backend/.env.example`、`.env.prod.example`）里留空。
