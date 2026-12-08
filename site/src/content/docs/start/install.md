---
title: 安装
description: 在 DeepSeek Harness 的网页版或桌面端安装插件，含前置校验、装完自检、卸载与回滚。
sidebar:
  order: 1
---

## 概述

支持 **DeepSeek Harness 0.2.x**（`0.2.0` / `0.2.1`，含 rc 与 beta；`0.3.x` 暂未适配）。插件装进的是**当前 profile**，不是全局。

先过三条前置校验，任何一条不过都别往下走：

```bash
node -v                       # 需要 v22 或更高
echo "$env:DSH_PROFILE"       # 当前 profile 名，例如 desktop / web
echo "$env:DSH_PROFILE_DIR"   # 该 profile 的目录，插件装到这里
```

- Node < 22：`engines` 会挡，先升 Node。
- `DSH_PROFILE` 为空：你是从没有 profile 的方式起的 Harness，装完不会出现标签页，先按 Profile 方式启动。
- 同一台机器有多个 profile 时，**下面的命令要带对 `--profile`**，装错 profile 等于没装。

## 网页版

**两种装法，推荐第一种：不走 npm。**

### A. 从 GitHub Release 装（推荐，不需要 npm 账号）

```bash
dsh plugin --profile "$env:DSH_PROFILE" add https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.0/minglink-dsh-jailbreak-workflow-0.11.0.tgz
dsh web
```

版本按 URL 里的 tag 固定（`workflow-lite-v0.11.0`）。升版本时把 URL 换成新的 tag 即可；
查历史版本：[Releases](https://github.com/Minglink/dsh-jailbreak-workflow/releases)。

### B. 从 npm 装（尚未发布）

`@minglink/dsh-jailbreak-workflow` **目前还没发到 npm**，两个源都是 404，所以这条现在会失败：

```bash
dsh plugin --profile "$env:DSH_PROFILE" add @minglink/dsh-jailbreak-workflow   # 暂不可用
```

发上去之后这一条才有意义；在那之前请用 A。


`dsh plugin` 会把后面的参数原样转给 profile 目录里的 pnpm，所以 `add` / `remove` / `list` 都可以用。

## 桌面端

1. 侧边栏「**插件**」→「**添加插件**」→「**安装第三方插件**」。
2. 填入 `@minglink/dsh-jailbreak-workflow`，点击「**安装**」。
3. **重启** DeepSeek Harness。

## 装完自检（三步都过才算装好）

1. **配置里能看到**：`dsh --profile "$env:DSH_PROFILE" --dump-config`，输出里应出现 `dsh-jailbreak-workflow`。
2. **标签页出现**：新建会话，页顶出现「**工作流**」标签。
3. **数据目录可写**：`~/.dsh/workflow-lite` 存在且可写（首次启动自动建；被别的程序占住或只读会失败）。

任一步不过，先看下面的失败对照，再进[常见问题](/dsh-jailbreak-workflow/faq/)。

## 失败对照

| 现象 | 多半是 | 怎么办 |
|---|---|---|
| `dsh: command not found` | CLI 不在 PATH | 用 `dsh web` 的完整路径启动，或把 dsh 加进 PATH 后重开终端 |
| 报 `Unsupported engine` / peer 冲突 | Node < 22，或 DSH 是 0.3.x | 升 Node 到 22+；0.3.x 先降回 0.2.x |
| 装完重启也没有「工作流」标签 | 装错 profile，或没重启 | 用 `--dump-config` 核对装到了哪个 profile，卸掉重装到当前 profile |
| 标签在但画布空白、控制台 404 | 客户端资源没被加载（缓存或半装） | 硬刷新（`Ctrl+F5`）；仍空就卸载重装 |
| `EACCES` / `EPERM` 写 profile 失败 | profile 目录权限或被杀软锁 | 关掉占用进程，确认 `%USERPROFILE%\.dsh\profiles` 可写后重试 |
| 团队 registry 报 401 / 403 | 私有源凭证失效 | `npm whoami` 自检，重新 `npm login` |
| 写 `~/.dsh/workflow-lite` 失败 | 数据目录指向只读位置 | 在「插件设置 → 数据目录」改回 `~/.dsh/workflow-lite` |

## 卸载与回滚

```bash
dsh plugin --profile "$env:DSH_PROFILE" remove @minglink/dsh-jailbreak-workflow
```

桌面端也可以在「插件」里选到该项点「卸载」。卸载只摘插件，**不会删数据**：

| 想清掉 | 位置 | 说明 |
|---|---|---|
| 工作流、版本、运行记录 | `~/.dsh/workflow-lite` | 先整目录复制备份，再删 |
| 插件写入的 Skill | `~/.agents/skills` 下本插件装的条目 | 只删自己装的那几个，别删整个目录 |

装回旧版：`dsh plugin --profile "$env:DSH_PROFILE" add @minglink/dsh-jailbreak-workflow@<版本>`。

## 跨宿主（不走 DSH 插件）

Antigravity / Claude Code / Codex / Grok 用 MCP 形态接，不需要安装插件：

```bash
npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.0/minglink-dsh-jailbreak-workflow-0.11.0.tgz mcp
```

各宿主的具体注册写法跑 `npx -y https://github.com/Minglink/dsh-jailbreak-workflow/releases/download/workflow-lite-v0.11.0/minglink-dsh-jailbreak-workflow-0.11.0.tgz setup all` 看。

下一步：[创建第一个工作流](/dsh-jailbreak-workflow/start/first-workflow/)。
