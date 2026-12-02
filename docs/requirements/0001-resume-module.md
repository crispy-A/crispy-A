---
title: 需求 0001 · 简历模块
status: moved
updated: 2026-12-02
---

# 需求 0001：简历模块

> status: moved（2026-12-02）。简历由独立项目承载，本仓库不再实现；本文保留为历史记录。首页改版见 [需求 0002](0002-homepage.md)。

## 背景

脚手架已完成，README 的下一步建议第一个业务模块。2026-11-29 产出了三个可交互的 HTML 设计提案，位于 `design-drafts/resume/`（本地文件，未入 Git，去向见 [STATUS.md](../STATUS.md) Open Items）：

| 方向 | 文件 | 气质 | 布局 |
|---|---|---|---|
| A 纸上编辑部 | `design-drafts/resume/a-editorial.html` | 浅色纸感、印刷排版 | 左目录 / 中 A4 纸 / 右排版台 |
| B 暗房工作台 | `design-drafts/resume/b-darkroom.html` | 近黑 + 柠檬绿，延续首页 | 图标栏 / 暗房 / 检查器；写作 / 设计 / 检查三模式 |
| C 同页双态画廊 | `design-drafts/resume/c-gallery.html` | 杂志跨页、展示态即页面 | 单栏，编辑态左侧大纲滑入 |

对比与建议见 `design-drafts/resume/index.html` 的「怎么选」。

## 目标

- 为站点增加简历 / 履历模块：公开展示 + 管理员可编辑。
- 复用现有 JWT 鉴权（[architecture.md](../architecture.md)「请求流」）与 PostgreSQL；数据模型从现有三张表扩展。

## 非目标

- 待方向确定后补充。

## 待决问题（需要用户拍板，每个都可能成为一条 ADR）

1. 方向：A / B / C，或组合（提案建议「B 的编辑器 + C 的展示页」）。
2. 强调色：朱砂 / 柠檬绿 / 克莱因蓝；是否与首页统一。
3. 字体：是否引入 Web 字体（当前全部系统字体栈）。
4. 是否保留肖像；浅 / 深色策略。
5. 是否需要导出 PDF（A / B 纸张即版式，C 需另做打印样式）。
6. 编辑方式：行内编辑（所见即所得）还是表单。
7. 简历数据模型：JSON 文档 vs 关系表；是否需要版本 / 历史。

## 方案

待方向确定后补充：数据模型、接口、前端组件拆分、设计令牌。

## 验收标准

待补充。每条必须绑定「验证命令」与「期望输出」；无法机器验证的标 MANUAL 并说明理由。

## 验证命令

- 前端：`cd frontend && npm run build`
- 后端（涉及接口或表时）：`cd backend && go build ./... && go vet ./... && go test ./...`，并设 `TEST_DATABASE_URL` 跑一次集成测试

## 变更记录

- 2026-11-30：从设计提案整理为需求草案（agent）。
- 2026-12-02：简历方向迁至独立项目（`nb-resume`），本文标记 moved；本仓库不再实现（agent）。
