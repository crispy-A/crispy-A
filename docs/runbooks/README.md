---
title: 运维手册索引
updated: 2026-11-30
---

# 运维手册索引

只做索引，正文在各自文件，避免两份真相。

| 主题 | 文件 | 说明 |
|---|---|---|
| 发版、备份、回滚、常见问题 | [RELEASE.md](../../RELEASE.md) | 面向阿里云 `/data/crispy-A`；Compose 跑 `db + api + web`，宿主机 Nginx 反代 8081 |
| 部署拓扑与首次部署 | [deploy/README.md](../../deploy/README.md) | 两种拓扑、验证清单、更新回滚、国内镜像加速 |
| 宿主机 Nginx（HTTPS） | [deploy/nginx-host.conf](../../deploy/nginx-host.conf) | 方式 A：托管 `frontend/dist`，`/api` 反代 8080；方式 B：全量反代 8081（注释） |
| 宿主机 Nginx（HTTP） | [deploy/nginx-http.conf](../../deploy/nginx-http.conf) | 无 TLS 的示例 |
| 容器内 Nginx | [frontend/nginx.conf](../../frontend/nginx.conf) | `web` 容器：静态资源 + `/api` 反代到 `api` |
| 启停脚本 | [start.sh](../../start.sh)、[stop.sh](../../stop.sh) | Linux；默认读 `.env.prod`，固定启用 `--profile web`，健康检查走 8081 |
| Compose 定义 | [compose.yaml](../../compose.yaml) | `db` / `api` 默认，`web` 在 profile |
| 本机数据库 | [scripts/db.ps1](../../scripts/db.ps1) | 便携版 PostgreSQL 启停 |
| 接口冒烟 | [scripts/smoke-test.ps1](../../scripts/smoke-test.ps1) | 登录 → me → refresh → logout |
| 配置模板 | [.env.prod.example](../../.env.prod.example)、[backend/.env.example](../../backend/.env.example) | 复制后填写 |

## 两种拓扑（待明确推荐哪种）

- 方式 A：宿主机 Nginx 托管 `frontend/dist`，`/api` 反代到 api 容器 `127.0.0.1:8080`。`deploy/README.md` 推荐。
- 方式 B：`web` 容器托管前端并反代 `/api`，宿主机只反代到 `127.0.0.1:8081`。`start.sh`、`stop.sh`、`RELEASE.md` 实际使用。

两者都能工作；新人容易混淆。见 [STATUS.md](../STATUS.md) Open Items。
