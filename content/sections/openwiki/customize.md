---
title: Customize OpenWiki
titleZh: 自定义 OpenWiki
source: https://docs.langchain.com/oss/openwiki/customize
status: translated
descriptionZh: 设置路径忽略规则、Wiki 指令、智能体指引和遥测选项。
---

# 自定义 OpenWiki

你可以通过忽略规则、Wiki 编写要求、智能体指引和遥测设置来自定义 OpenWiki。

## 忽略路径 {#ignore-paths}

在仓库根目录创建 `.openwikiignore`，从生成文档时读取的路径中排除私有、自动生成或无关内容。语法和行为见[代码模式](/oss/openwiki/code-mode#ignore-paths)。

## Wiki 指令 {#wiki-instructions}

OpenWiki 在运行时会读取以下文件。你可以直接编辑，也可以在聊天中让 OpenWiki 修改要求，例如 `openwiki "Update openwiki/INSTRUCTIONS.md to focus on the public API"`。

| 模式 | 路径 | 用途 |
| --- | --- | --- |
| 代码 | `openwiki/INSTRUCTIONS.md` | 用户编写的共享要求，定义仓库文档的范围和优先事项 |
| 个人 | `~/.openwiki/INSTRUCTIONS.md` | 个人 Wiki 的全局指令 |

常规的 `--init` 和 `--update` 不会改写这些文件。

## 智能体指令文件 {#agent-instruction-files}

每次代码模式运行时，OpenWiki 会在仓库根目录维护智能体指引：

- **`AGENTS.md`**：文件不存在时创建。只改写 `<!-- OPENWIKI:START -->` 与 `<!-- OPENWIKI:END -->` 之间的区块，保留其他内容。
- **`CLAUDE.md`**：仅在已存在时更新。其中的受管理区块引用 `@AGENTS.md`，以便 Claude Code 读取相同指令。文件不存在时不会创建；若文件只有一行 `@AGENTS.md`，也不会更改。

这些受管理的内容会告诉编程智能体何时查看生成的 Wiki，以获取仓库上下文。

## 本地配置目录 {#local-configuration-directory}

代码模式和个人模式默认都把设备本地状态保存在 `~/.openwiki/`：

| 路径 | 模式 | 用途 |
| --- | --- | --- |
| `~/.openwiki/.env` | 两种模式 | 提供商配置、API 密钥和连接器 OAuth 令牌 |
| `~/.openwiki/openwiki.sqlite` | 两种模式 | 会话检查点数据库 |
| `~/.openwiki/install-id` | 两种模式 | 匿名遥测使用的随机安装标识 |
| `~/.openwiki/wiki/` | 个人 | 个人 Wiki 输出 |
| `~/.openwiki/INSTRUCTIONS.md` | 个人 | 个人 Wiki 编写要求 |
| `~/.openwiki/onboarding.json` | 个人 | 初次配置时保存的个人偏好与连接器调度计划 |
| `~/.openwiki/connectors/` | 主要是个人 | 连接器原始数据和配置。个人来源使用此路径，代码模式接入 LangSmith 时也可在这里缓存原始数据。 |

代码模式的仓库产物，例如生成的 Wiki、`openwiki/.claims/` 下的事实声明、`openwiki/INSTRUCTIONS.md` 和 `openwiki/.last-update.json`，保存在项目中，并不放在 `~/.openwiki/` 下。详情见[代码模式](/oss/openwiki/code-mode)和[个人模式](/oss/openwiki/personal-mode)。

### 更改状态目录 {#override-the-state-directory}

启动 OpenWiki 前设置 `OPENWIKI_CONFIG_DIR`，即可改用其他可写目录，例如挂载进容器的卷：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENWIKI_CONFIG_DIR=/data/openwiki openwiki personal --init
```

此变量会选用独立的状态目录。OpenWiki 不会移动或删除已有的 `~/.openwiki`。如需保留原有状态，请自行复制，并将变量指向一个专用目录，因为 OpenWiki 会限制目录权限，仅供当前用户使用。

## 遥测 {#telemetry}

OpenWiki 默认收集匿名汇总用量数据，帮助项目了解工具的使用方式并改进它。

**收集的内容**：每次记录对应一条 `openwiki_run` 事件，以 `~/.openwiki/install-id` 中的随机安装标识区分。

- 每次被记录的运行：命令（`init` 或 `update`）和结果（`success`、`failure` 或 `no-op`）。失败时还记录大致的错误类别，从不记录错误消息。交互式聊天、`auth` 和 `ingest` 不会记录。
- 初次配置时（仅 `init`）：知识库模式（`code` 或 `personal`）、模型提供商、已配置的连接器名称。不会记录连接器内容。

**从不收集**：文件内容、仓库数据或名称、凭据、提示词、模型输出、连接器载荷、错误消息、文件路径、URL、模型 ID、运行时长、IP 地址或个人信息。不会使用 GeoIP 补充数据。

定时任务和 CI 运行会使用共用的 CI 标识另行标记，不计为不同安装。

### 关闭遥测 {#opt-out}

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export OPENWIKI_TELEMETRY_DISABLED=1
# or
export DO_NOT_TRACK=1
```

若要长期禁用遥测，将 `OPENWIKI_TELEMETRY_DISABLED=1` 加入 `~/.openwiki/.env`；在 CI 中则将其设为工作流环境变量。

如需确认一次运行会发送哪些内容，可在命令中添加 `--telemetry-file=<path>`。

## 另请参阅 {#see-also}

- [代码模式](/oss/openwiki/code-mode)
- [个人模式](/oss/openwiki/personal-mode)
- [自动更新](/oss/openwiki/automate-updates)
- [模型提供商](/oss/openwiki/providers)

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/openwiki/customize.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
