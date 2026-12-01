---
title: "Deep Agents overview"
titleZh: "Deep Agents 概览"
source: "https://docs.langchain.com/oss/python/deepagents/overview"
descriptionZh: "提供任务规划、子智能体和文件系统上下文的智能体框架，有 Managed Deep Agents 托管版和 Deep Agents SDK 两种使用方式。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Deep Agents 概览

> 提供任务规划、子智能体和文件系统上下文的智能体框架，有 Managed Deep Agents 托管版和 Deep Agents SDK 两种使用方式。

Deep Agents 是面向复杂多步骤任务的[智能体框架](https://docs.langchain.com/oss/python/concepts/products.md#agent-harnesses-like-the-deep-agents-sdk)。它以 LangChain 和 LangGraph 为基础，增加了任务规划、用于管理上下文的虚拟文件系统、派生子智能体和长期记忆等能力。

如果希望在无需管理基础设施的情况下运行生产智能体，可以从 [Managed Deep Agents 托管版](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md)入手。如果要在使用同一套框架的同时获得最大的灵活性，可以通过 [Deep Agents SDK](#self-host-with-the-sdk) 自行托管智能体，或运行自定义的 [Agent Server](https://docs.langchain.com/langsmith/deployment.md)。

## 选择如何运行 Deep Agents {#choose-how-to-run-deep-agents}

<CardGroup cols={2}>
<Card title="Managed Deep Agents 托管版" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md" icon="cloud" cta="从这里开始" rich>
借助托管基础设施，构建能处理复杂长任务的深度智能体。LangSmith 负责运行智能体框架、Agent Server、沙盒和定时计划。
</Card>
<Card title="Deep Agents SDK" href="#self-host-with-the-sdk" icon="server" cta="使用 SDK" rich>
同一套 Deep Agents 框架，提供最大的灵活性。你可以自行托管智能体，需要更细粒度的运行时控制时，也可以运行自定义 Agent Server。
</Card>
</CardGroup>

Deep Agents 具备以下能力：

* **在环境中执行操作**：使用工具执行操作、读写文件和运行代码。
* **连接你的数据**：在需要时加载记忆、技能和领域知识。
* **管理不断增长的上下文**：为长任务总结历史记录，并将大型结果转存到上下文之外。
* **并行执行任务**：将任务委派给运行在独立上下文窗口中的通用或专用子智能体。
* **让人参与关键决策**：在关键决策点暂停，等待人工审批。
* **随着使用不断改进**：根据实际使用情况更新记忆、技能和提示词。

如果场景需要，还可以启用[任务规划](#task-planning)和[技能](#skills)等可选能力。各组件的完整介绍见[核心能力](#core-capabilities)。

## 使用 SDK 自行托管 {#self-host-with-the-sdk}

如果要在自己的进程或容器中运行智能体，需要定制[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)、存储或检查点组件，或希望自行配置 [Agent Server](https://docs.langchain.com/langsmith/deployment.md)，可以使用开源 SDK。如果要使用托管部署，请参阅 [Managed Deep Agents 托管版](https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md)。

### 动手试试 {#try-it}

[打开官方交互演示](https://docs.langchain.com/oss/python/deepagents/overview#try-it)，体验 Deep Agents 与基础智能体的区别。

### 快速开始 {#quickstart}

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> def get_weather(city: str) -> str:
>     """Get weather for a given city."""
>     return f"It's always sunny in {city}!"
>
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     tools=[get_weather],
>     system_prompt="You are a helpful assistant",
> )
>
> # Run the agent
> agent.invoke(
>     {"messages": [{"role": "user", "content": "what is the weather in sf"}]}
> )
> ```

<Card title="查看示例追踪" href="https://smith.langchain.com/public/7d967908-787f-4084-aa8c-4e513b29e322/r" icon="external-link" rich>
打开此示例在 LangSmith 上的公开运行记录。
</Card>

如需使用 SDK 构建智能体，请参阅[快速开始](https://docs.langchain.com/oss/python/deepagents/quickstart.md)和[自定义指南](https://docs.langchain.com/oss/python/deepagents/customization.md)。

> [!TIP]
>
> 用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-overview)追踪请求、调试智能体行为并评估输出。请按[可观测性快速开始](https://docs.langchain.com/langsmith/observability-quickstart.md)进行配置。

## 核心能力 {#core-capabilities}

![按类别划分的智能体框架能力](https://mintcdn.com/langchain-5e9cc07a/jtty0O--UJOKG0nK/oss/images/agent_harness_capabilities.svg?fit=max\&auto=format\&n=jtty0O--UJOKG0nK\&q=85\&s=0ff671d72badd0844826660dfcb04391)

Deep Agents 是一个[智能体框架](https://docs.langchain.com/oss/python/concepts/products.md#agent-harnesses-like-the-deep-agents-sdk)。它与其他智能体框架使用同样的核心工具调用循环，同时内置了让智能体能可靠完成实际任务的能力：

<CardGroup cols={2}>
<Card title="执行环境" href="#execution-environment" icon="bolt" rich>
工具、虚拟文件系统、可选沙盒及 REPL（解释器）。
</Card>
<Card title="上下文管理" href="#context-management" icon="database" rich>
技能、记忆、摘要、上下文转存和提示词缓存。
</Card>
<Card title="任务委派" href="#delegation" icon="sitemap" rich>
派生子智能体和可选的任务规划。
</Card>
<Card title="运行控制" href="#steering" icon="user" rich>
人工审批和中断。
</Card>
</CardGroup>

[`deepagents`](https://pypi.org/project/deepagents/) 是一个独立库，基于 [LangChain](https://docs.langchain.com/oss/python/langchain/) 的智能体核心组件构建。它使用 [LangGraph](https://docs.langchain.com/oss/python/langgraph/) 运行时实现持久化执行、流式传输和人工介入等功能。

[LangChain](https://docs.langchain.com/oss/python/langchain/) 是提供智能体核心组件的开发框架。
如需了解 LangChain、LangGraph 和 Deep Agents 之间的区别，请参阅[开发框架、运行时和智能体框架](https://docs.langchain.com/oss/python/concepts/products.md)。与 Anthropic 框架的对照见 [Deep Agents 与 Claude Agent SDK 对比](https://docs.langchain.com/oss/python/deepagents/comparison.md)。

如果想构建不带这些内置能力的自定义智能体，可以使用 LangChain 的 [`create_agent`](https://docs.langchain.com/oss/python/langchain/agents)，或构建自定义 [LangGraph](https://docs.langchain.com/oss/python/langgraph/overview.md) 工作流。

## 执行环境 {#execution-environment}

执行环境是智能体执行操作的地方，包含四层：

* **[工具](#tools-and-mcp)**：智能体可调用的自定义函数、API 和数据库。
* **[虚拟文件系统](#virtual-filesystem-access)**：由可插拔后端支持的文件工具。
* **[文件系统权限](#filesystem-permissions)**：声明哪些路径允许智能体读取或写入。
* **[代码执行](#code-execution)**：在沙盒中运行 Shell 命令，以及使用进程内 JavaScript 解释器。

**[流式传输](#streaming)**通过带类型的事件流，让你实时跟进消息、工具、值和已委派的任务。

### 工具与 MCP {#tools-and-mcp}

使用 `tools=` 参数传入自定义函数、LangChain 工具或来自任意 [MCP 服务器](https://docs.langchain.com/oss/python/deepagents/tools.md#mcp-tools)的工具。Deep Agents 完整支持[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)，可通过标准接口连接数据库、API、文件系统等。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="anthropic:claude-sonnet-4-6",
    tools=[search, fetch_page, run_query],
)
```

如需了解如何定义自定义工具、使用 MCP 服务器，或查看框架内置工具的完整列表，请参阅[工具](https://docs.langchain.com/oss/python/deepagents/tools.md)。

### 访问虚拟文件系统 {#virtual-filesystem-access}

框架提供可配置的虚拟文件系统，由不同的[可插拔后端](https://docs.langchain.com/oss/python/deepagents/backends.md)提供支持：内存状态、本地磁盘、LangGraph 存储、组合路由，或使用[权限规则](https://docs.langchain.com/oss/python/deepagents/permissions.md)控制读写权限的自定义后端。

后端支持以下文件系统操作：

| 工具 | 说明 |
| - | - |
| `ls` | 列出目录中的文件及元数据，例如大小和修改时间。 |
| `read_file` | 读取文件内容，附带行号；大型文件可设置读取偏移量和数量上限。还可以返回图像、视频、音频和文档等非文本文件的多模态内容块。支持的扩展名见下文。 |
| `write_file` | 创建文件，或覆盖现有文件。 |
| `edit_file` | 在文件中执行精确的字符串替换，可使用全局替换模式。 |
| `delete` | 删除单个文件，或递归删除目录及其内容。 |
| `glob` | 查找与模式匹配的文件，例如 `**/*.py`。 |
| `grep` | 搜索文件内容。支持只输出文件、输出带上下文的匹配内容或输出计数。 |
| `execute` | 在环境中运行 Shell 命令，仅适用于[沙盒后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。 |

> [!NOTE]
>
> `delete` 工具要求 `deepagents>=0.7`。如果后端不支持删除，系统会自动向模型隐藏该工具。

> [accordion] 支持的多模态文件扩展名
>
> | 类型 | 扩展名 |
> | - | - |
> | [图像](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.png`、`.jpg`、`.jpeg`、`.gif`、`.webp`、`.heic`、`.heif` |
> | [视频](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.mp4`、`.mpeg`、`.mov`、`.avi`、`.flv`、`.mpg`、`.webm`、`.wmv`、`.3gpp` |
> | [音频](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.wav`、`.mp3`、`.aiff`、`.aac`、`.ogg`、`.flac` |
> | [文件](https://docs.langchain.com/oss/python/langchain/messages.md#multimodal) | `.pdf`、`.ppt`、`.pptx` |

> [accordion] 不使用默认文件系统工具
>
> 如需向模型隐藏上面列出的文件系统工具，请注册一个带 `excluded_tools` 的[框架配置描述](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import HarnessProfile, register_harness_profile
>
> register_harness_profile(
>     "anthropic:claude-sonnet-4-6",
>     HarnessProfile(
>         excluded_tools=frozenset(
>             {"ls", "read_file", "write_file", "edit_file", "delete", "glob", "grep"}
>         ),
>     ),
> )
> ```
>
> 系统会拒绝通过 `excluded_middleware` 移除 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 本身，因为它是 [Deep Agents 组件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)不可缺少的一层。请使用 `excluded_tools` 只隐藏模型可见的工具，保留底层中间件。若要移除 `task` 工具，请参阅[不使用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#running-without-subagents)。

> [accordion] 限制文件系统工具
>
> > [!NOTE]
> >
> > `FilesystemMiddleware` 上的 `tools` 许可列表需要 `deepagents>=0.7`。
>
> 如果只想公开上述文件系统工具的一部分，而不是全部隐藏，可以为 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 指定 `tools` 许可列表，并通过 `middleware=` 传入该实例。不在列表中的内置文件系统工具将从模型的工具列表中移除。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.middleware import FilesystemMiddleware
>
> # Read-only agent: write_file, edit_file, delete, and execute are never shown
> agent = create_deep_agent(
>     model="claude-sonnet-4-6",
>     middleware=[
>         FilesystemMiddleware(backend=backend, tools=["read_file", "ls", "glob", "grep"]),
>     ],
> )
> ```
>
> `tools` 列表中必须始终包含 `read_file`，否则创建智能体时会抛出 `ValueError`。当配置的后端不支持 `execute` 或 `delete` 时，对应工具也会从可用工具中移除。通过 `create_deep_agent` 自身的 `tools=` 参数添加的自定义工具不受此许可列表影响。
>
> 这样传入自定义的 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware) 实例会替换主智能体的默认实例，通用子智能体也会继承同一限制。参见[覆盖默认中间件实例](https://docs.langchain.com/oss/python/deepagents/customization.md#override-a-default-middleware-instance)。声明式子智能体不会继承此限制；如需单独限制，请在该子智能体的 `middleware` 字段中加入 `FilesystemMiddleware(tools=...)` 实例。

技能、记忆、代码执行和上下文管理等多项框架能力都会使用虚拟文件系统。
你也可以在为 Deep Agents 构建自定义工具和中间件时使用文件系统。

更多信息见[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)。要生成可让智能体通过文件系统读取的持久化代码库维基，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

### 文件系统权限 {#filesystem-permissions}

框架支持声明式权限规则，用来控制智能体可以读写哪些文件和目录。权限规则适用于上文列出的内置文件工具，按声明顺序求值，第一条匹配的规则生效。

创建智能体时，将规则列表传入 `permissions=` 以设置权限。每条规则包括：

* `operations`：`"read"`、`"write"` 或两者。
* `paths`：匹配文件或目录的 Glob 模式。
* `mode`：`"allow"` 或 `"deny"`。

规则从上到下求值，以第一条匹配的规则为准。如果没有匹配的规则，则允许执行操作。

这种方式可以将智能体限制在指定目录（例如 `/workspace/`），保护 `.env` 或凭据等敏感文件，还可以让子智能体的访问权限比父智能体更窄。

权限规则不适用于[沙盒后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)，因为沙盒后端支持用 `execute` 工具执行任意命令。若需自定义校验，请参阅[后端策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)。

规则的完整结构、示例和子智能体的权限继承见[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)。

### 代码执行 {#code-execution}

Deep Agents 支持两种代码执行方式：

* [沙盒后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)提供 `execute` 工具，用于在隔离环境中运行 Shell 命令。
* [解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)添加 `eval` 工具，用于在作用域受限的 QuickJS 运行时中运行 JavaScript。

当智能体需要安装依赖、运行测试、调用 CLI 或操作系统文件时，使用沙盒后端。沙盒后端实现 `SandboxBackendProtocolV2`；检测到这种后端时，框架会将 `execute` 工具加入智能体的可用工具。

当智能体只需要轻量的可编程层来执行循环、批处理、确定性数据转换或编程调用工具时，可以使用解释器。解释器不支持访问 Shell、安装软件包或访问文件系统和网络。

沙盒配置、提供商和文件传输 API 见[沙盒](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。QuickJS 运行时和编程调用工具见[解释器](https://docs.langchain.com/oss/python/deepagents/interpreters.md)。

### 流式传输 {#streaming}

[事件流](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)将智能体运行暴露为带类型的投影，可分别订阅消息、工具调用、值和输出。Deep Agents 增加了 `stream.subagents`，让每项已委派任务都有独立的句柄，分别获取它的消息、工具调用和嵌套子智能体事件流。

## 上下文管理 {#context-management}

上下文管理组件控制智能体知道什么、在令牌限制内能运行多久，以及跨会话保留哪些信息。它包含四层：

* **[技能](#skills)**：从技能文件中按需逐步加载领域知识。
* **[记忆](#memory)**：启动时从 `AGENTS.md` 文件加载持久化的指令和偏好。
* **[摘要与上下文转存](#summarization-and-context-offloading)**：自动压缩对话历史和大型工具结果。
* **[提示词缓存](#prompt-caching)**：支持该能力的模型可缓存提示词的静态部分，加速推理并降低成本。

### 技能 {#skills}

技能为深度智能体封装专门的工作流、领域知识和自定义指令。

每个技能都遵循 [Agent Skills 标准](https://agentskills.io/)，位于一个包含 `SKILL.md` 文件的目录中，还可以附带脚本、模板、参考资料和其他支持资源。

Deep Agents 逐步加载技能：启动时读取 `SKILL.md` 的前置元数据，只有当任务确实需要某项技能时，才读取完整内容。这既使启动上下文保持精简，也让丰富的能力可以按需使用。

更多信息见[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)。

### 记忆 {#memory}

记忆让深度智能体能够跨对话保留上下文，例如编码风格、偏好、约定和项目规范。

通过 [`AGENTS.md` 文件](https://agents.md/)提供记忆，在创建智能体时通过 `memory` 参数传入。与技能不同，记忆文件始终会加载，内容存放在配置的后端（`StateBackend`、`StoreBackend` 或 `FilesystemBackend`）中。

智能体还可以根据交互和反馈更新记忆，让偏好和做事方式延续下来，不必在每个线程中重新说明。

配置细节和示例见[记忆](https://docs.langchain.com/oss/python/deepagents/customization.md#memory)。若要生成供编码智能体通过 `AGENTS.md` 发现的代码库维基，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

### 摘要与上下文转存 {#summarization-and-context-offloading}

框架会管理上下文，让深度智能体能在令牌限制内完成长任务，并把当前最相关的信息留在上下文中。

上下文流包含四部分：

* **输入上下文**：系统提示词、记忆、技能和工具提示词共同决定智能体起初掌握哪些信息。
* **压缩**：内置的上下文转存和摘要功能会压缩对话历史和大型中间结果。
* **隔离**：让子智能体在独立上下文中处理繁重的子任务，并仅返回最终结果（参见[任务委派](#delegation)）。
* **长期记忆**：持久化存储在不同线程之间传递信息。

这些机制共同支持超出单个上下文窗口的多步骤任务，并减少手动裁剪上下文和令牌用量。

配置细节见[上下文工程](https://docs.langchain.com/oss/python/deepagents/context-engineering.md)。关于多模态输入输出，见[多模态](https://docs.langchain.com/oss/python/deepagents/multimodal.md)。

### 提示词缓存 {#prompt-caching}

对 Anthropic 和 Amazon Bedrock 模型，`create_deep_agent` 会自动对提示词的静态部分应用提示词缓存。这部分内容包括在多次调用中反复出现的基础智能体指令、记忆和技能，可降低长任务的延迟和成本。

使用 Anthropic 模型或受支持的 Bedrock 模型（Claude 或 Nova）时，默认启用提示词缓存，无需额外配置。

其他提供商支持的缓存选项，见[中间件集成](https://docs.langchain.com/oss/python/integrations/middleware.md)。

## 任务委派 {#delegation}

委派组件让智能体能够把大型问题分解成更小、可并行执行的工作单元。它分为两层：

* **[任务规划](#task-planning)**：可选择启用 `write_todos` 工具，以结构化方式追踪任务。
* **[子智能体](#subagents)**：用于处理隔离子任务的临时子智能体。

### 任务规划 {#task-planning}

任务规划是一项可选的框架能力，让智能体能够维护结构化任务列表。

从 v0.7 开始，需要显式启用任务规划。此前版本默认包含任务规划中间件。

任务规划通常适用于：

* 耗时较长或复杂的多步骤任务。
* 能力较弱、需要明确记录任务进度的模型。
* 基于智能体状态实时更新的界面（见[待办列表](https://docs.langchain.com/oss/python/deepagents/frontend/todo-list.md)）。

向 middleware 参数传入 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)，即可让智能体使用 `write_todos` 工具来规划执行过程。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    middleware=[TodoListMiddleware()],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    middleware=[TodoListMiddleware()],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    middleware=[TodoListMiddleware()],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    middleware=[TodoListMiddleware()],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    middleware=[TodoListMiddleware()],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    middleware=[TodoListMiddleware()],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from langchain.agents.middleware import TodoListMiddleware

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    middleware=[TodoListMiddleware()],
)
```

任务支持状态跟踪（`'pending'`、`'in_progress'`、`'completed'`），状态会持久化在智能体状态中。这样，智能体便能以轻量方式整理和跟进长期任务。

配置选项和行为细节见[待办列表](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#to-do-list)。

### 子智能体 {#subagents}

框架包含内置 `task` 工具，使主智能体能够创建临时子智能体，用于需要独立进行、耗时较长、包含多个步骤或可以并行处理的任务。
子智能体分为两种：同步子智能体（默认）会阻塞上层智能体，直到返回一份独立报告；[异步子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md)可并行运行，并可通过启动、检查、更新和取消等工具在运行过程中调整。

子智能体的执行机制包括：

* **隔离或继承上下文**：默认以自己的独立上下文调用子智能体（`mode: "isolated"`）。使用 `mode: "fork"` 可继承父智能体的完整对话历史（见[分叉式子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#forked-subagents)）。
* **自主执行**：每个调用都独立运行至完成。
* **一次交接**：仅向主智能体返回一份最终报告。
* **可配置的策略**：使用[默认的 `general-purpose` 子智能体](https://docs.langchain.com/oss/python/deepagents/subagents#default-subagent)，或定义带有专用提示词和工具的[自定义子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#custom-subagents)。
* **无状态消息传递**：子智能体是无状态的，无法发回多条消息。
* **上下文和令牌效率**：将繁重的子任务隔离在独立上下文中，只返回精简结果。

如需更多信息，见[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)。要移除 `task` 工具，请参阅[不使用子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#running-without-subagents)。

## 运行控制 {#steering}

运行控制组件让人在智能体运行时干预其行为，并设置文件系统权限。

### 人工介入 {#human-in-the-loop}

Deep Agents 集成 LangGraph 中断机制，可在敏感工具调用前暂停以等待审批。要启用此行为，在 `create_deep_agent` 中设置 `interrupt_on` 参数。

`interrupt_on` 接受工具名称到中断配置的映射。例如，`interrupt_on={"edit_file": True}` 会在每次编辑前暂停，你可以在执行前批准、补充指示或修改工具输入。

这样，你就能为破坏性操作、昂贵的 API 调用和交互式调试加上一层运行时安全控制。

如需更多信息，见[人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)。

## 开始使用 {#get-started}

<CardGroup cols={2}>
<Card title="Managed Deep Agents 托管版" href="https://docs.langchain.com/langsmith/python/managed-deep-agents-overview.md" icon="cloud" rich>
使用托管部署基础设施构建深度智能体。
</Card>
<Card title="SDK 快速开始" href="https://docs.langchain.com/oss/python/deepagents/quickstart.md" icon="rocket" rich>
使用同一套智能体框架，由你自己托管。
</Card>
<Card title="自定义" href="https://docs.langchain.com/oss/python/deepagents/customization.md" icon="adjustments" rich>
了解 SDK 的自定义选项。
</Card>
<Card title="Deep Agents Code" href="https://docs.langchain.com/oss/deepagents/code/overview.md" icon="terminal" rich>
使用 Deep Agents Code。
</Card>
<Card title="ACP" href="https://docs.langchain.com/oss/python/deepagents/acp.md" icon="plug-connected" rich>
通过 ACP 在代码编辑器中使用深度智能体。
</Card>
<Card title="API 参考" href="https://reference.langchain.com/python/deepagents/" icon="external-link" rich>
查阅 `deepagents` API 参考。
</Card>
</CardGroup>

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/overview.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
