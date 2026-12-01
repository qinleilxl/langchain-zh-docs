---
title: "Managed Deep Agents project structure"
titleZh: "Managed Deep Agents 项目结构"
source: "https://docs.langchain.com/langsmith/python/managed-deep-agents-project-structure"
descriptionZh: "了解 Managed Deep Agents 的项目目录布局。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Managed Deep Agents 项目结构

> 了解 Managed Deep Agents 的项目目录布局。

Managed Deep Agents 项目是一个普通的 Python 包，必须包含一个位于根目录的智能体入口。其余路径要么是你导入的普通模块，要么是 MDA 为启用托管功能而自动发现的文件和目录。

> [!NOTE]
>
> Managed Deep Agents 已开启**公开 [测试](https://docs.langchain.com/langsmith/release-stages.md)**，支持 [LangSmith Cloud](https://docs.langchain.com/langsmith/cloud.md) 和[自带云环境（BYOC）](https://docs.langchain.com/langsmith/byoc.md)。BYOC 要求 Managed Deep Agents CLI 和 SDK 版本为 v0.10 或更高。

## 项目布局 {#project-layout}

```text Project layout theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
my-agent/
├── agent.py                        # Core agent definition

├── instructions.md                 # Managed context
├── skills/
│   └── <name>/
│       └── SKILL.md

├── tools/                          # Application code
│   └── mcp.py                      # MCP server declaration
├── middleware/

├── channels/                       # Managed configuration
│   └── <name>.py
├── schedules/
│   └── <name>.py
├── sandbox/
│   └── __init__.py
├── identity.py
├── memory.py

├── pyproject.toml                  # Dependencies
├── .env                            # Local and deploy secrets

└── evals/                          # Harbor workspace
    ├── harbor-job.json
    └── <task>/                     # Harbor task
        ├── Task.md
        ├── instruction.md
        ├── environment/
        └── tests/
```

唯一必需的文件是项目根目录下的 `agent.py`。[智能体定义](https://docs.langchain.com/langsmith/python/managed-deep-agents-agent-definition.md)在 `agent` 中保存。这个 `agent` 必须使用 `define_deep_agent` 创建并通过同名变量导出。一个项目只能有一个智能体入口。

## MDA 如何处理项目文件 {#how-mda-treats-project-files}

* **托管上下文**：[`instructions.md`](https://docs.langchain.com/langsmith/python/managed-deep-agents-instructions) 定义系统提示词。[`skills/`](https://docs.langchain.com/langsmith/python/managed-deep-agents-skills) 下的各个目录包含特定任务的指令，如 `SKILL.md` 和配套文件。MDA 会将 `instructions.md` 和 `skills/` 同步到 [Context Hub](https://docs.langchain.com/langsmith/python/managed-deep-agents-context-hub.md)。可选的[持久记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md)也由 Context Hub 提供存储。

* **应用代码**：[`tools/`](https://docs.langchain.com/langsmith/python/managed-deep-agents-tools) 和 [`middleware/`](https://docs.langchain.com/langsmith/python/managed-deep-agents-middleware) 下的文件是普通项目模块，从智能体入口导入即可。其他本地模块也一样。

* **托管配置**：如果特定路径存在，就会启用对应功能。对于 `channels/` 和 `schedules/`，只有直接子文件是托管声明，嵌套模块不算。

  | 路径 | 启用的功能 |
  | - | - |
  | `identity.py` | [调用者身份验证](https://docs.langchain.com/langsmith/python/managed-deep-agents-identity.md) |
  | `memory.py` | [持久记忆](https://docs.langchain.com/langsmith/python/managed-deep-agents-memory.md) |
  | `channels/<name>.py` | [消息渠道](https://docs.langchain.com/langsmith/python/managed-deep-agents-channels.md) |
  | `tools/mcp.py` | [MCP 连接器](https://docs.langchain.com/langsmith/python/managed-deep-agents-mcp-connectors.md) |
  | `schedules/<name>.py` | [Cron 定时计划](https://docs.langchain.com/langsmith/python/managed-deep-agents-schedules.md) |
  | `sandbox/__init__.py` | [沙盒文件系统和 Shell](https://docs.langchain.com/langsmith/python/managed-deep-agents-sandboxes.md) |

  `tools/` 下都是普通模块，只有一个例外：`tools/mcp.py` 是托管声明，导出模块级的 `mcp`。 `tools/` 下的其他模块都是由你导入的应用代码。

* **依赖和密钥**：在 `pyproject.toml` 中声明依赖，它也会设置[部署使用的 Python 版本](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md#set-the-python-version)。MDA 在本地加载 `.env`，并将非保留值作为部署密钥转发。保留的平台变量和 `.env` 文件不会打包到构建归档中。更多信息见[部署托管智能体](https://docs.langchain.com/langsmith/python/managed-deep-agents-deploy.md)。

* **评估**：Managed Deep Agents 的[评估](https://docs.langchain.com/langsmith/python/managed-deep-agents-evals.md)使用 Harbor。运行 `mda evals init -i`，借助编码智能体和 `eval-engineering` 技能开发评估任务。生成的运行时文件留在 `.mda/evals/`，不会随智能体一同部署。

## 共享项目外部的代码 {#share-code-from-outside-the-project}

构建时只复制项目目录。若要使用同级目录里的软件包，请把它声明为本地依赖：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add ../shared
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from shared import helper
```

将共享代码放入独立的软件包。它的 `pyproject.toml` 需要包含 `[project]` 和 `[build-system]`：

```toml ../shared/pyproject.toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[project]
name = "shared"
version = "0.1.0"

[build-system]
requires = ["hatchling"]
build-backend = "hatchling.build"
```

MDA 会把该软件包复制进构建产物。编辑时 `mda dev` 会重新加载它，`mda deploy` 会一并部署它。

## 后续步骤 {#next-steps}

<CardGroup cols={2}>
<Card title="快速开始" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-quickstart.md" icon="rocket" rich>
使用 `mda` CLI 创建和部署第一个托管智能体。
</Card>
<Card title="教程" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-tutorial.md" icon="book" rich>
为快速开始中的研究助手添加持久记忆和每日计划。
</Card>
<Card title="设计智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-design-agent.md" icon="palette" rich>
一个完整项目，其中每个根目录文件都对应一项 MDA 能力。
</Card>
<Card title="付费媒体智能体模板" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-paid-media-agent.md" icon="chart-bar" rich>
一个完整项目，其中每个根目录文件都对应一项 MDA 能力。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/langsmith/managed-deep-agents-project-structure.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
