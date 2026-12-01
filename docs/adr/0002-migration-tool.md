---
title: ADR-0002 · 数据库迁移 —— 自研内嵌 SQL 迁移器
status: accepted
date: 2026-11-25
updated: 2026-11-30
---

# ADR-0002：数据库迁移 —— 自研内嵌 SQL 迁移器

- 状态：accepted
- 日期：2026-11-25（迁自 `.ai-memory/project_memory.md`，2026-11-30 入库）
- 影响范围：`backend/internal/database/migrate.go`、`backend/internal/database/migrations/`

## 背景

脚手架需要可审查、零额外 CLI 的迁移机制。

## 决策驱动因素

- 不引入额外部署步骤或命令行工具。
- 逻辑可完全审查。
- 多实例同时启动不冲突。

## 备选方案

| 选项 | 优势 | 劣势 | 复杂度 |
|---|---|---|---|
| goose / golang-migrate | 成熟、支持 down | 额外依赖与 CLI | 中 |
| 自研约 90 行迁移器 | 依赖少、逻辑透明、内嵌 embed | 无 down、无 checksum | 低 |

## 决策

自研迁移器：按文件名排序、单文件单事务、`pg_advisory_lock` 防并发、记录到 `schema_migrations`。服务启动时自动执行。

理由：脚手架阶段只需向上迁移；代码量可完全审查，避免为未使用的 down / checksum 付依赖成本。

## 后果

- 好：新增迁移只需放一个 `.sql` 文件并重启；多实例启动安全。
- 坏：无自动回滚与 checksum；每个迁移文件头必须手写回滚 SQL；运维 DDL 前需备份（`RELEASE.md`）。

## 重新考虑的条件

出现多人并行迁移、需要 down、或需要 `CREATE INDEX CONCURRENTLY` 时，迁移到 goose / golang-migrate。

## 关联

- [architecture.md](../architecture.md)「数据模型」
- [ADR-0001](0001-auth-model.md)
