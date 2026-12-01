---
title: 当前状态
updated: 2026-11-30
---

# 当前状态

> 每次任务开始读这里，结束前在「交接日志」追加一条。Open Items 解决后删掉对应行。全文保持 ≤ 120 行。

## 进行中

- 无进行中的编码任务。
- 简历模块处于需求草案阶段（[requirements/0001-resume-module.md](requirements/0001-resume-module.md)，status: proposed），等待选方向。

## 下一步（待用户定）

1. 简历模块：从 `design-drafts/resume/` 三个方向（A 纸上编辑部 / B 暗房工作台 / C 同页双态画廊）选一个或组合 → 写 ADR → 把需求 0001 置为 accepted → 实现。
2. 第一个带 CRUD 的业务模块：加 PUT / PATCH / DELETE 路由时同步扩展 CORS 方法白名单。
3. 登录限流（按 IP + 账号）与审计日志。
4. CI：`go vet` + `go test` + `npm run build` + `node scripts/docs-check.mjs`。
5. 需要单二进制部署时，用 `embed` 把前端产物打进 Go 服务。

## Open Items

- [ ] `design-drafts/` 是否入库（含约 2.3 MB 截图）——暂时保留在工作区，不入库、不忽略。
- [ ] 两套部署拓扑并存（宿主机 Nginx 托管 dist → 8080；`web` 容器 → 8081），`deploy/README.md` 推荐前者、`start.sh` / `RELEASE.md` 使用后者，文档未明确推荐哪种。
- [ ] 登录接口没有限流 / 验证码。
- [ ] 没有改密、找回密码（管理员密码创建后只能直接更新 `users.password_hash`）；refresh token 未实现「重放即全量撤销」。
- [ ] `sessions` 表无清理：过期 / 撤销的会话永久留存。
- [ ] 没有 CI、没有生产监控埋点。
- [ ] 前端尚未做登录页与后台 UI，refresh 接入时需单飞并限制重试。

## 已知限制（设计层面，不打算近期改）

- 迁移只向上，无自动回滚；发布前必须备份（`RELEASE.md`）。
- access token 登出后最多 15 分钟内仍有效（[ADR-0001](adr/0001-auth-model.md)）。

## 交接日志（只追加，新的在上）

### 2026-11-30 · 文档系统 P1 + P2 · agent

- 做了什么：新增 `AGENTS.md`（命令 / 环境坑 / 约束 / 验证清单 / 文档协议 / 文档地图）、`CLAUDE.md` 桥接、`docs/`（索引、overview、architecture、需求 0001 草案、ADR 0001–0003、solutions ×4、runbooks 索引、模板 ×4）、`scripts/docs-check.mjs`；README 更新目录树、加文档导航，鉴权 / 数据库细节迁到 `architecture.md`，已知限制 / 下一步迁到本文件；删除 `.artifacts/arch/` 下的架构图与生成脚本（未入库文件，按用户决定不纳入版本控制）。
- 验证：`node scripts/docs-check.mjs` → 0 errors / 0 warnings / 17 files；负向测试（临时坏链接、幽灵路径、ADR 跳号、未索引文档）→ 5 errors 全部命中，清理后恢复 0。`go build/vet/test` 与 `npm run build` 未跑：本次未改 Go / TS 代码。
- 未完成：简历模块方向待选；`design-drafts/` 去向待定。
- 下一步：用户审阅 `docs/`；选定简历方向后写 ADR-0004，并把需求 0001 置为 accepted。
