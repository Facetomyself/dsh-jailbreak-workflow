# 更新日志

格式遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.0.0] - 2026-12-09

首个 1.0.0 正式版本：确立独立品牌与运行时标识，并针对大规模、重计算、百千级工作流与实例的长期稳定运行和可复现交付完成全链路重构。从历史旧版升级时，首次启动会自动将旧数据目录里的工作流、模板、版本、记忆、资料与实例记录一次性非破坏性复制到 `~/.dsh/jailbreak-workflow`，旧目录原样保留。

### Added

- 支持 DeepSeek Harness（0.2.x 原生插件）、Google Antigravity（原生 Sidecar 与 MCP App）、Claude Code、OpenAI Codex、Grok 及独立浏览器 Studio 共用同一份工作流库与 Skill 目录。
- 内置「破甲制作 v3」十步多回路研究工作流包（`presets/破甲制作.jbwf.zip`）与 `jailbreak-research` Skill，首次启动自动预置。
- 新增基于有界并发与 stat/SHA-256 双重校验的 4096 项 LRU 磁盘解析缓存，百千条工作流与实例目录冷热切换稳定无抖动。
- 新增工作流中心与切换器的渐进分页加载（80 条分批渲染）与大列表动画保护，千级工作流与实例检索、切换保持流畅。
- 新增非阻塞异步工作流包压缩与解包管线，导入导出大型工作流包不再阻塞主事件循环。
- 新增工作流记忆与版本快照、节点与提示词级差异对比、画布实时看板展示与独立 `SKILL.md` 导出能力。
- 新增首次升级自动一次性非破坏性数据迁移，自动将历史旧目录数据复制到 `~/.dsh/jailbreak-workflow`。

### Changed

- 全面独立品牌与运行时体系：插件标识、RPC 通道与设置命名空间统一为 `jailbreak-workflow`，模型工具统一为 `jailbreak_workflow`，默认数据目录为 `~/.dsh/jailbreak-workflow`（环境变量 `JAILBREAK_WORKFLOW_DATA_DIR` / `JAILBREAK_WORKFLOW_SKILLS_DIR`），工作区运行目录为 `.jailbreak-workflow/runs/`。
- 导出工作流包格式升级为 `.jbwf.zip`（清单类型 `dsh-jailbreak-workflow.workflow`），导入端继续静默兼容历史 `.wflite.zip` 工作流包。
- 重构图拓扑分析、资源聚合、全量校验、计划编译、运行状态校验与游标推进为严格线性复杂度，大幅提升大图与多轮长循环的计算与复现性能。
- 优化大规模存储统计、批量实例清理与记忆引用反向索引为单次遍历与有界并发执行，避免 Windows 句柄耗尽与临时文件改名竞争。
- 优化 DeepSeek Harness 0.2.2-rc.x 兼容性，完整覆盖 `0.2.0` / `0.2.1` / `0.2.2+` 的插件清单、peer 区间与桌面端加载路径。

### Other

- 不兼容变更：模型工具名由旧名改为 `jailbreak_workflow`，插件通道改为 `jailbreak-workflow`，工作区新实例目录改为 `.jailbreak-workflow/runs/`，浏览器偏好键改用 `jailbreak-workflow.*` 前缀；历史数据目录会在首次启动时自动复制迁移，历史 `.wflite.zip` 工作流包可直接导入。
