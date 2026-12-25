---
title: 需求 0003 · MoDex 产品介绍页
status: accepted
updated: 2026-12-18
---

# 需求 0003：MoDex 产品介绍页

> status: accepted。2026-12-18 用户要求：MoDex 项目已更新，阅读最新项目并增加产品介绍页。路由方案见 [ADR-0004](../adr/0004-product-page-routing.md)。

## 背景

MoDex 已从 v1.1.0 迭代到 v1.3.0：新增实时渲染（第 4 种视图）、预览选区 AI 写回、统一设置页、设置备份、多文件夹工作区等；质量基线为 283 项单元测试 / 239 项 E2E 断言。首页只有展签与外链，需要一个能讲清产品、展示真实界面并承接下载的站内产品页。

内容依据：MoDex 仓库的 README 与 Release Notes v1.3.0 / v1.2.0（2026-12-18 拉取的 `master`）。

## 目标

- 新增 `/works/modex` 产品介绍页，继续使用站点的 Klein Blue 视觉体系与纸白展厅语言。
- 用真实截图与准确规格介绍 MoDex v1.3.0：四种视图、AI 写作助手、Local-first 安全边界、工作区与设置、7 套预览样式、下载与版本记录。
- 四视图区可交互：编辑 / 分栏 / 预览 / 实时渲染，默认展示 v1.3 的实时渲染；支持鼠标与左右方向键切换。
- 首页 MoDex 展签增加「产品介绍 →」入口，并同步最新版本与检查数据（v1.3.0、283 unit · 239 E2E）。
- 下载区给出安装包 / 便携版 / GitHub / Release notes 链接与 SHA-256 校验值。
- 保持静态站点形态，不新增运行时依赖；响应式、键盘可达、`prefers-reduced-motion` 可用。

## 非目标

- Duro 产品页（后续复用同一路由结构）。
- 后台编辑 / CMS、评论、多语言。
- 在线下载计数、更新检查或接口改动。
- 引入 React Router 或状态库（见 ADR-0004）。

## 待决问题

- 无。路由定为首版轻量 pathname 路由；视觉沿用站点既有令牌。

## 方案

### 路由

| 路径 | 页面 |
|---|---|
| `/` | 首页（需求 0002） |
| `/works/modex` | MoDex 产品介绍页 |
| 其他 | 404 页（返回首页） |

`frontend/src/App.tsx` 依据 `window.location.pathname` 分发；链接使用普通 `<a>`，依赖 Nginx `try_files ... /index.html`（现有 `frontend/nginx.conf` 与 `deploy/nginx-host.conf` 已具备）。hash 锚点由 `hashchange` 监听与 `scrollIntoView` 处理。

### 页面结构

1. **Hero**：Works / 001、MoDex、定位句、安装包 / 便携版 / GitHub 按钮、v1.3.0 规格；主截图 + 实时渲染浮层。
2. **01 — Four views**：四视图切换器（截图 + 说明 + 快捷键）。
3. **02 — AI, with a review step**：11 条内置指令 + 自定义、scope/apply、行级 diff、审阅态与撤销。
4. **03 — Local by default**：离线与安全边界清单（CSP、IPC、safeStorage、回收站、哈希版本等）。
5. **04 — Workspace**：多文件夹、自动保存、外部变更、粘贴图片。
6. **05 — Details**：7 套预览样式、统一设置页、快捷键与设置备份。
7. **06 — Release 1.3.0**：安装包 / 便携版 / SHA-256、v1.3 / v1.2 / v1.1 版本记录。
8. 共用 `Nav` / `Footer` 与 404 页。

### 代码与资源

| 路径 | 职责 |
|---|---|
| `frontend/src/App.tsx` | 首页 + pathname 路由 + hash 滚动 + 404 |
| `frontend/src/ModexPage.tsx` | MoDex 产品页结构、四视图切换、下载与版本数据 |
| `frontend/src/modex.css` | 产品页专属布局、响应式与组件样式 |
| `frontend/src/chrome.tsx` | 共用导航与页脚 |
| `frontend/src/useReveal.ts` | 首页 / 产品页共用 reveal hook |
| `frontend/src/content.ts` | 首页内容；MoDex 增加 `path`、更新版本与规格 |
| `frontend/src/assets/modex/` | MoDex v1.3 截图（WebP）、应用图标 |

## 验收标准

| # | 标准 | 验证命令 / 方式 | 期望输出 |
|---|---|---|---|
| 1 | `/works/modex` 可直达并渲染 MoDex 产品页；首页展签有「产品介绍 →」 | 打开首页与 `/works/modex` | 页面标题正确；首页入口可跳转 |
| 2 | 四视图切换可用，默认实时渲染；点击与方向键切换图片、说明与快捷键 | MANUAL：浏览器点击 4 个 tab + 方向键 | 4 张截图与说明对应；`aria-selected` 正确 |
| 3 | 内容与 MoDex v1.3.0 一致 | MANUAL：对照 MoDex README / Release Notes | 版本、283 / 239、下载文件名与 SHA-256 准确 |
| 4 | 1440 / 1024 / 768 / 390 宽度无横向溢出，图片全部加载 | MANUAL：浏览器设备模拟 | `scrollWidth ≤ innerWidth`；无 broken image |
| 5 | 首页仍只展示 MoDex → Duro，无 ACM；更新为 v1.3.0 / 283 · 239 | 浏览器 + 代码检索 | 无 ACM；版本与规格已更新；hash 锚点可定位 |
| 6 | 生产构建通过 | `cd frontend && npm run build` | exit 0；`tsc -b` 与 `vite build` 成功 |
| 7 | 文档校验通过 | `node scripts/docs-check.mjs` | 0 errors / 0 warnings |

## 验证命令

```bash
cd frontend
npm run build

cd ..
node scripts/docs-check.mjs
```

后端未改动，`go build/vet/test` 不在本次验收范围。

## 变更记录

- 2026-12-18：初始化；按 MoDex v1.3.0 落地 `/works/modex` 与首页入口（agent）。
