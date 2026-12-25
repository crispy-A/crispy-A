---
title: 文档索引
updated: 2026-12-18
---

# 文档索引

Crispy A 的项目知识库。人从 `README.md` 起步；agent 从根目录 `AGENTS.md` 起步，再按本索引按需读。

## 怎么用

| 想知道 | 读 | 何时更新 |
|---|---|---|
| 项目做什么、不做什么、为什么选这套技术 | `overview.md` | 里程碑或范围变化 |
| 模块边界、依赖方向、请求流、数据模型 | `architecture.md` | 结构性变更 |
| 现在做到哪、下一步、卡住什么 | `STATUS.md` | 每次任务开始 / 结束 |
| 某模块的需求、方案、验收标准 | `requirements/0003-modex-page.md`（MoDex 产品页）、`requirements/0002-homepage.md`（首页）、`requirements/0001-resume-module.md`（moved，历史） | 新需求或范围变化 |
| 为什么这样选、放弃了什么 | `adr/0001-auth-model.md`、`adr/0002-migration-tool.md`、`adr/0003-docs-system.md`、`adr/0004-product-page-routing.md` | 决策分叉时新增；旧记录不改，只 supersede |
| 某个坑怎么解 | `solutions/README.md` | 解决非显然问题后 |
| 部署、发版、回滚、备份 | `runbooks/README.md` | 运维方式变化 |
| 新文档怎么写 | `_templates/adr.md`、`_templates/requirement.md`、`_templates/solution.md`、`_templates/handoff.md` | — |

## 规则

- 单一事实源：每种信息只在一处维护，其他地方只放链接。
- 可变性：`adr/` 与交接日志只追加；`STATUS.md` 随时改；`overview.md` / `architecture.md` 低频改；`requirements/` 版本化。
- 权限：agent 可直接写 `STATUS.md` 与 `solutions/`；其余先给 diff 提议，用户确认后落盘。
- 校验：`node scripts/docs-check.mjs` 检查 frontmatter、内链、索引覆盖、引用的代码路径是否真实存在、活文档是否过期。
- 协议全文与依据：`adr/0003-docs-system.md`；日常操作规则在根目录 `AGENTS.md` 的「文档协议」。
