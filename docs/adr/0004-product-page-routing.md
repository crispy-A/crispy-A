---
title: ADR-0004 · 产品页路由 —— 基于 pathname 的轻量路由，不引入 React Router
status: accepted
date: 2026-12-18
updated: 2026-12-18
---

# ADR-0004：产品页路由 —— 基于 pathname 的轻量路由，不引入 React Router

- 状态：accepted（2026-12-18 随需求 0003 落地）
- 影响范围：`frontend/src/App.tsx`、`frontend/src/chrome.tsx`、`frontend/nginx.conf`、`deploy/nginx-host.conf`、`deploy/nginx-http.conf`

## 背景

站点此前只有单页首页，没有路由。需求 0003 新增 `/works/modex`，后续还会增加 Duro 等产品页；部署是静态 `dist` + Nginx 反代，前端没有服务端渲染。

## 决策驱动因素

- 只有少量产品页，不需要嵌套路由、数据加载器或复杂的布局复用。
- 保持零新增运行时依赖；不因一个页面引入路由库。
- 产品页 URL 必须可直达、可分享、可刷新（不能只靠 hash）。
- 现有 Nginx 配置已经支持 SPA fallback：`try_files $uri /index.html`。
- 后续产品页可以按同一模式扩展；若页面数量或交互复杂度上来，可重新评估。

## 备选方案

| 选项 | 优势 | 劣势 | 复杂度 |
|---|---|---|---|
| React Router v7 | 生态成熟、嵌套路由、滚动恢复 | 新增依赖与包体；当前只有 2–3 个页面，收益有限 | 中 |
| Hash 路由（`/#/works/modex`） | 不需要服务器 fallback | URL 不干净；与首页现有 `#works` 锚点混用 | 低 |
| 多 HTML 入口（Vite MPA） | 每个页面独立 | 共享导航 / 样式需要额外构建配置；React 复用成本高 | 中 |
| **pathname 轻量路由（选中）** | 无依赖；URL 干净；直接复用现有静态部署 | 切换页面整页刷新；路由表需自己维护 | 低 |

## 决策

选择「pathname 轻量路由」：

- `frontend/src/App.tsx` 读取 `window.location.pathname`，映射 `/` → 首页、`/works/modex` → 产品页、其余 → 404；监听 `popstate` 更新。
- 站内链接使用普通 `<a href="/...">`，由浏览器完成导航与刷新。
- hash 锚点由 `hashchange` 监听处理：临时关闭 `scroll-behavior: smooth` 后 `scrollIntoView`，再用 60ms 兜底处理首次带 hash 的直开。
- 依赖 Nginx `try_files` 对未知路径回落到 `index.html`；现有 `frontend/nginx.conf` 与 `deploy/nginx-host.conf` 已满足，`deploy/nginx-http.conf` 反代到 `web` 容器，由容器内 Nginx 处理。

## 后果

- 好：不新增依赖；产品页可直达 / 刷新 / 分享；路由逻辑集中且易读。
- 坏：站内切换是整页刷新，没有客户端过渡；每增加一个页面要手动补一条路由；需要持续保证 Nginx fallback 配置不被改坏。
- 可接受：个人站点目前页面少，整页刷新成本低，视觉过渡仍由页面内 reveal 承担。

## 重新考虑的条件

- 产品页超过 4–5 个，或需要共享的页面级布局 / 滚动恢复 / 嵌套路由；
- 需要客户端页面过渡或路由级代码分割；
- 需要把路由状态与后台 / 登录态联动。

出现以上情况时，再评估迁移到 React Router，并保留旧 URL 兼容。

## 关联

- [需求 0003 · MoDex 产品介绍页](../requirements/0003-modex-page.md)
- `frontend/src/App.tsx`
- `frontend/nginx.conf`、`deploy/nginx-host.conf`、`deploy/nginx-http.conf`
