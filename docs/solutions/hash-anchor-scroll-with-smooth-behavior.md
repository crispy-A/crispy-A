---
title: 锚点链接不滚动：hash 变化不重跑路由 effect + smooth 滚动干扰
updated: 2026-12-18
tags: [hash, anchor, scrollIntoView, smooth, 路由, 锚点]
---

# 锚点链接不滚动：hash 变化不重跑路由 effect + smooth 滚动干扰

- 修复日期：2026-12-18

## 症状

- 从 `/works/modex` 点导航 `Works`（`/#works`）回到首页后，URL 带 hash，但页面停在顶部。
- 在首页点 `Signals`（`/#signals`），URL 地址栏变成 `#signals`，但页面不滚动。
- 自动化浏览器里直接调用 `scrollIntoView()` 后，`window.scrollY` 仍为 `0`。

## 根因

1. `frontend/src/App.tsx` 的 hash 滚动 effect 只依赖 `[path]`；同页点击 `/#signals` 只触发 `hashchange`，`pathname` 不变，effect 不会重跑。
2. 全局 `html { scroll-behavior: smooth }` 让 `scrollIntoView()` 走平滑动画；在自动化 / 后台标签页里动画可能不落地，调用返回后位置未变。

## 解法

- 把滚动逻辑抽成 `apply()`，在 `App.tsx` 的 effect 中：
  - 首次加载用 `setTimeout(apply, 60)` 兜底；
  - 监听 `hashchange`，用 `setTimeout(apply, 0)` 处理同页锚点；
  - 执行前临时设置 `document.documentElement.style.scrollBehavior = 'auto'`，滚动完成后恢复原值；无 hash 时 `window.scrollTo(0, 0)`。
- 保留 CSS 的 `scroll-behavior: smooth`，正常用户的手动锚点仍有平滑滚动。

## 验证

- 1440×900 浏览器：新开 `/#practice` → `practice` 顶部距视口 92px；从 `/works/modex` 点 `/#works` → `works` 顶部 92px；首页点 `/#signals` → `signals` 顶部 92px；`/#download` 同理。
- 四视图 tab、首页产品入口与 404 路由正常；无横向溢出。

## 适用范围

- 任何依赖 pathname 路由 + 同页锚点的静态 SPA；凡是链接带 `#`，都要确认是路径变化还是仅 hash 变化。
- 自动化测试里不要依赖 `scroll-behavior: smooth` 的动画完成；断言前用 `behavior: 'instant'` 或临时关闭 smooth。
