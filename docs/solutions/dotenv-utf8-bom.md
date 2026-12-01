---
title: .env 带 UTF-8 BOM 导致解析失败
updated: 2026-11-30
tags: [config, env, encoding, windows]
---

# .env 带 UTF-8 BOM 导致解析失败

- 修复日期：2026-11-25（提交 `aa05fbd`）

## 症状

Windows 编辑器保存 `backend/.env` 时写入 UTF-8 BOM。两种表现：服务启动报 `parse .env` 错误；或更糟——godotenv 静默失败、`.env` 全部未生效，服务因 `DATABASE_URL is required` 等校验失败，看起来像「配置没写」。

## 根因

godotenv 不处理 BOM。文件首行 `DATABASE_URL=...` 被读成 `\uFEFFDATABASE_URL`，键名不匹配，整份文件解析失败或被忽略。

## 解法

`backend/internal/config/config.go` 的 `loadDotEnv`：

- 自己读文件，去掉前导 `\uFEFF`，再交给 `godotenv.Unmarshal`；
- 解析错误直接上抛，而不是「变量全空但服务照常启动」；
- 已存在的进程环境变量优先于 `.env`。

## 验证

- `cd backend && go test ./internal/config -v`：`TestLoadDotEnvAcceptsUTF8BOM`、`TestLoadDotEnvKeepsExistingEnvironment` 覆盖 BOM 与优先级。
- 手工：在 `.env` 首行前加 BOM，启动应正常读取。

## 适用范围

任何在 Windows 上手工编辑、由程序读取的文本配置文件。新增读配置代码时照做：先去 BOM，解析失败就报错。
