---
title: PowerShell 5.1 把无 BOM 的 UTF-8 当 ANSI 解析
updated: 2026-11-30
tags: [powershell, encoding, windows]
---

# PowerShell 5.1 把无 BOM 的 UTF-8 当 ANSI 解析

- 修复日期：2026-11-25（提交 `1fe31d2`、`aa05fbd`）

## 症状

`scripts/db.ps1`、`scripts/smoke-test.ps1` 在 Windows PowerShell 5.1 下输出乱码，或某一行被「吞掉」导致下一行不执行；中文注释越多的脚本越容易复现。

## 根因

Windows PowerShell 5.1 读取脚本文件时，若文件是无 BOM 的 UTF-8，会按系统 ANSI 代码页解析。多字节中文字符被错误切分后，可能吞掉紧随其后的换行，使注释与下一行合并。

## 解法

- `scripts/*.ps1` 一律纯 ASCII：不写中文注释、不输出中文（提交 `1fe31d2` 把输出改成 ASCII）。`scripts/db.ps1` 头部有同样的提醒。
- 其他文件（`.env`、Markdown）保持 UTF-8 即可，但有 BOM 问题，见 [dotenv-utf8-bom.md](dotenv-utf8-bom.md)。

## 验证

- 在 Windows PowerShell 5.1（不是 PowerShell 7）里运行 `powershell -File scripts/db.ps1 status`：输出无乱码且各步骤都执行。
- 机器检查：`grep -nP '[^\x00-\x7F]' scripts/*.ps1` 应无输出。

## 适用范围

所有在 Windows PowerShell 5.1 下执行的 `.ps1` 文件。PowerShell 7+ 默认 UTF-8，不受影响，但项目仍统一纯 ASCII。
