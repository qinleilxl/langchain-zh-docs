---
title: "Changelog"
titleZh: "更新日志"
source: https://docs.langchain.com/oss/python/releases/changelog
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 更新日志

> 记录 LangChain 生态 Python 软件包的更新与改进。

**订阅**：更新日志提供 [RSS 源](https://docs.langchain.com/oss/python/releases/changelog/rss.xml)，可接入 [Slack](https://slack.com/help/articles/218688467-Add-RSS-feeds-to-Slack)、[电子邮件](https://zapier.com/apps/email/integrations/rss/1441/send-new-rss-feed-entries-via-email)、[Readybot](https://readybot.io/) 或 [RSS Feeds to Discord Bot](https://rss.app/en/bots/rssfeeds-discord-bot) 等 Discord 机器人，以及其他订阅工具。

**2026 年 11 月 11 日**

## `langchain` v1.5.0 {#langchain-v150}

LangChain 1.5 新增决策模型和由决策驱动的中间件。下文也列出 LangChain 1.4.0 以来核心包和集成包的一些改进。

* **最低要求为 Python 3.11**：`langchain` 1.5 与 `langchain-core` 1.8 不再支持 Python 3.10。升级这些包前请先升级 Python。
* **Decisions API**：`langchain_core.decisions` 新增 `BaseDecisionModel`，可对文本、消息和结构化状态提供有类型的概率性判断。问题支持二元判断（`Noul`）、类别选择（`Choice`）、有序评分（`Score`）和边界框（`Box`）。（[langchain#41765](https://github.com/langchain-ai/langchain/pull/41765)）
* **决策驱动中间件（Beta）**：`ModelRouterMiddleware` 根据配置的选项和指令为每次运行选择模型。`AutoModeMiddleware` 对配置中指定的工具调用进行分类，并拦截它判断为有风险的调用。这两种中间件的早期版本曾在 `langchain-typesafe` 发布，现在必须通过 `classifier=` 显式提供决策模型。（[langchain#41766](https://github.com/langchain-ai/langchain/pull/41766)）
* **TypeSafe 0.1**：`TypeSafeClassifier` 实现 Decisions API，支持图像输入及 `Box` 回答。此前的实验性中间件导入路径已弃用，请改从 `langchain.agents.middleware` 导入并传入 `classifier=TypeSafeClassifier()`。用法和迁移说明见 [TypeSafe 集成指南](https://docs.langchain.com/oss/python/integrations/providers/typesafe)。
* **统一处理拒绝响应**：OpenAI 和 Anthropic 的拒绝响应使用标准 `refusal` 内容块。详见[处理模型拒绝](https://docs.langchain.com/oss/python/langchain/models.md#handle-a-model-refusal)。
* **摘要改进**：`SummarizationMiddleware` 支持通过 `summarizer=` 指定独立模型或自定义可调用对象。
* **对话过程中更新配置**：支持的模型可以在不重启对话的情况下处理 [Anthropic 的系统提示词和工具更新](https://docs.langchain.com/oss/python/integrations/chat/anthropic#mid-conversation-system-messages)、[OpenAI Responses 的工具新增](https://docs.langchain.com/oss/python/integrations/chat/openai#add-tools-mid-conversation)，以及 [OpenAI 的推理力度变更](https://docs.langchain.com/oss/python/integrations/chat/openai#changing-reasoning-effort-mid-conversation)。

**2026 年 10 月 22 日**

## `langchain-core` v1.7.0 {#langchain-core-v170}

在[事件流](https://docs.langchain.com/oss/python/langchain/event-streaming.md)中，工具调用参数现在以 `tool-call-delta` 事件流式传输。每条事件只带来新生成的参数片段，如同文本的 `text-delta`。旧版本发送的是 `block-delta`，每条事件都会重复此前累积的全部参数。

### 先升级客户端，再升级服务器 {#upgrade-clients-before-the-server}

低于以下版本的客户端不支持 `tool-call-delta`。例如，较早版本的 `@langchain/react` 可能导致 `useMessages` 视图停止更新。[Agent Server](https://docs.langchain.com/langsmith/agent-server.md) 不会修改事件，只会透传，因此客户端收到哪些事件取决于服务器上的 `langchain-core` 版本。

1. 升级所有读取流的客户端：
   * JavaScript：将 `@langchain/react`、`@langchain/vue`、`@langchain/svelte` 或 `@langchain/angular` 升级到 1.2.6 或更高版本。
   * Python：将 `langchain-core` 升级到 1.6.13 或更高版本。 `langgraph-sdk` 使用它读取流。
2. 将服务器上的 `langchain-core` 升级到 1.7.0 或更高，同时将 `langchain` 升级到 1.4.7 或更高。

`langchain` 和 `deepagents` 支持任意 `langchain-core` 1.x 版本，因此升级其中任一包都可能引入 1.7.0。若要等所有客户端升级完再升级服务器，请先固定 `langchain-core<1.7.0`。

### 不兼容变更 {#breaking-changes}

从 `langchain-core` 1.6.13 起，迭代 `message.tool_calls` 时，每次只产出工具调用参数的新片段以及该次调用的 `id` 和 `name`。旧版本会产出此前累积的全部参数。将一次调用的片段拼接起来，即可得到完整参数；`message.tool_calls.get()` 仍返回解析后的工具调用。

**2026 年 10 月 14 日**

## `langchain` v1.4.6 {#langchain-v146}

`HumanInTheLoopMiddleware` 现在可以按每次工具调用暂停。设置 `interrupt_mode="per_call"` 后，每个需要审批的工具调用都会触发自己的中断，按其 ID 回答即可。默认仍是批量模式。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
HumanInTheLoopMiddleware(interrupt_on={...}, interrupt_mode="per_call")
```

### 新功能 {#features}

* **有类型的回答**：每个中断都附带 `response_schema`，列出该调用允许的决定，客户端可以按该模式构建表单。详见[读取响应模式](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md#read-the-response-schema)。
* **保存前验证**：LangGraph 会在保存前拒绝无效回答，让你修正后重新回答同一个中断。详见[修正无效回答](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md#correct-an-invalid-answer)。
* **编辑不能更换被调用工具**：`edit` 不允许换工具；修改后的参数仍需通过原工具的模式验证。

建议新建智能体采用按调用模式。LangChain 计划在下一个主要版本将其设为默认。详见[为每次工具调用单独暂停](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md#pause-once-per-tool-call)和[人工介入概览](https://docs.langchain.com/oss/python/concepts/human-in-the-loop.md)。

**2026 年 9 月 1 日**

## `langchain` v1.4.0 {#langchain-v140}

MCP 现已内置在 LangChain 的 `langchain.mcp` 命名空间，基于 [FastMCP](https://gofastmcp.com) 构建，取代独立的 `langchain-mcp-adapters` 包。用 `mcp` 可选依赖安装：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install "langchain[mcp]"
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add "langchain[mcp]"
```

> [!NOTE]
>
> `langchain.mcp` 命名空间处于 Beta 阶段。从中导入时会触发 `LangChainBetaWarning`。

### 新功能 {#features-2}

* **同一个适配器支持各种传输方式**：`MCPAdapter` 从目标推断传输方式。目标可以是 URL、通过 stdio 运行的本地脚本、进程内服务器、用于[多个服务器](https://docs.langchain.com/oss/python/langchain/mcp/connections.md#multiple-servers)的 `MCPConfig` 字典，或预先构建的 `fastmcp.Client`。`await adapter.list_tools()` 返回可直接传给 `create_agent` 的 LangChain 工具。详见 [MCP 概览](https://docs.langchain.com/oss/python/langchain/mcp.md)。
* **通过中断请求用户输入**：如果服务器在工具调用过程中需要输入，`MCPAdapter` 会以 LangGraph `interrupt()` 发出问题，让用户回答后恢复运行。详见[用户输入请求](https://docs.langchain.com/oss/python/langchain/mcp/tools.md#elicitation)。
* **通过 FastMCP 验证身份**：支持 Bearer 令牌、使用动态客户端注册的完整 OAuth 2.1 流程，以及任意 `httpx.Auth`，包括部署中的[按用户验证身份](https://docs.langchain.com/oss/python/langchain/mcp/auth.md#per-user-authentication)。详见[MCP 身份验证](https://docs.langchain.com/oss/python/langchain/mcp/auth.md)。
* **更丰富的工具元数据**：每个工具都在元数据的 `mcp` 命名空间携带来源信息，包括 `destructive_hint` 等注解，用于[为破坏性工具要求审批](https://docs.langchain.com/oss/python/langchain/mcp/tools.md#human-in-the-loop)。详见[工具元数据](https://docs.langchain.com/oss/python/langchain/mcp/tools.md#tool-metadata)。

### 迁移 {#migrating}

要从 `langchain-mcp-adapters` 迁移？`MCPAdapter` 已取代 `MultiServerMCPClient`，并且有几项功能发生变更或被移除。详见[迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-mcp-adapters.md)。

**2026 年 7 月 24 日**

## `deepagents` v0.7.0 {#deepagents-v070}

默认运行框架更精简，也更容易配置。默认智能体的一轮输入 token 数减少了 **65%**（5,395 → 1,895）。在[更新后的评估套件](https://www.langchain.com/blog/how-we-benchmark-deep-agents)中验证，质量未下降。

### 优化 {#optimizations}

* **默认提示词更精简**：预设基础提示词默认为空，也移除了与工具模式重复的工具使用说明。仅看默认智能体的工具模式，描述 token 总量减少 **43%**（4,005 → 2,302）。结合空基础提示词和改为按需启用的待办清单，默认智能体的一轮输入 token 数减少 **65%**（5,395 → 1,895）。工具行为不变。（[#4859](https://github.com/langchain-ai/deepagents/pull/4859)、[#4979](https://github.com/langchain-ai/deepagents/pull/4979)、[#5009](https://github.com/langchain-ai/deepagents/pull/5009)）

### 新功能 {#features-3}

* **[覆盖默认中间件实例](https://docs.langchain.com/oss/python/deepagents/customization.md#middleware)**：在 `middleware=` 中（包括子智能体的 `middleware`）加入名称 `.name` 与内置中间件相同的实例，现在会就地替换默认实例，不再因重复报错。例如，可以传入自定义 `SummarizationMiddleware(...)` 来调整 token 阈值或摘要模型，而无需先禁用内置实例。（[#4251](https://github.com/langchain-ai/deepagents/pull/4251)）
* **文件系统工具**：新工具 [`delete`](https://docs.langchain.com/oss/python/deepagents/tools#built-in-harness-tools) 可以删除文件或递归删除目录（[#3659](https://github.com/langchain-ai/deepagents/pull/3659)、[#3851](https://github.com/langchain-ai/deepagents/pull/3851)）；`write_file` 遇到现有文件时会覆盖，而不会报错（[#4109](https://github.com/langchain-ai/deepagents/pull/4109)）；`FilesystemMiddleware` 支持[工具允许列表](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)，可只公开选定的内置工具（[#4325](https://github.com/langchain-ai/deepagents/pull/4325)、[#4698](https://github.com/langchain-ai/deepagents/pull/4698)）。读取与搜索也针对开放模型做了优化：分页的 `read_file` 返回总行数、剩余行数及下一次 `offset`（[#4540](https://github.com/langchain-ai/deepagents/pull/4540)）；`grep` 和 `glob` 面对大型目录树时会返回带 `truncated` 标志的部分结果，不会一直卡住（[#4063](https://github.com/langchain-ai/deepagents/pull/4063)）；`grep` 新增 1,000 条匹配上限、流式输出和可选上下文行（[#4570](https://github.com/langchain-ai/deepagents/pull/4570)、[#4706](https://github.com/langchain-ai/deepagents/pull/4706)）。
* **更多提示词缓存支持**：通过 `deepagents[aws]` 可选依赖支持 Bedrock 提示词缓存（[#4108](https://github.com/langchain-ai/deepagents/issues/4108)），并支持 Fireworks 提示词缓存的自动会话亲和性（[#4598](https://github.com/langchain-ai/deepagents/pull/4598)）。
* **NVIDIA 支持**：内置 Nemotron 3 Ultra 运行框架配置，并支持标记 NIM 请求的应用来源。（[#4192](https://github.com/langchain-ai/deepagents/pull/4192)、[#4455](https://github.com/langchain-ai/deepagents/pull/4455)）

### 不兼容变更 {#breaking-changes-2}

* **待办规划改为按需启用**：`create_deep_agent` 不再默认包含 `TodoListMiddleware`。`write_todos` 工具、`todos` 状态通道和待办规划提示词默认均不存在，可通过 `middleware=[TodoListMiddleware()]` 恢复。（OpenAI Codex 运行框架配置仍会自动启用。）（[#4929](https://github.com/langchain-ai/deepagents/pull/4929)）
* **移除后端兼容层**：请传入具体的 `BackendProtocol` 实例而非工厂，为 `StoreBackend` 显式配置 `namespace`，并使用当前的 `ls`、`glob`、`grep`、`ReadResult` API。已删除的符号包括 `BackendFactory`、`BACKEND_TYPES`、`FileFormat` 和 `Unset`。新文件通过字符串保存 `FileData.content`；旧的 `list[str]` 内容仍可读取，并在下次写入时转换。（[#4541](https://github.com/langchain-ai/deepagents/pull/4541)）
* **输出格式变更**：`ls` 或 `glob` 结果为空时，输出改为 `No files found`，不再是 `[]`；`read_file` 不再渲染 `cat -n` 风格的固定宽度行号栏。请更新解析原始工具输出的代码。（[#4561](https://github.com/langchain-ai/deepagents/pull/4561)）

可以把下列提示词复制到 AI 编程助手，迁移代码以适配上述不兼容变更：

**供 AI 编程助手使用的提示词：将 Deep Agents 代码库从 v0.6.x 迁移到 v0.7**

将此代码库从 `deepagents` v0.6.x 迁移到 v0.7，以适配以下不兼容变更：

1. `create_deep_agent` 不再默认包含 `TodoListMiddleware`。如果项目依赖 `write_todos` 工具、`todos` 状态通道或待办规划提示词，请从 `langchain.agents.middleware`（不是 `deepagents`）导入 `TodoListMiddleware`，然后传给 `create_deep_agent`，以恢复这些功能：

   ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
   from langchain.agents.middleware import TodoListMiddleware
   from deepagents import create_deep_agent

   agent = create_deep_agent(middleware=[TodoListMiddleware()])
   ```

2. 已移除后端兼容层：`BackendFactory`、`BACKEND_TYPES`、`FileFormat` 和 `Unset` 已不存在。用具体的 `BackendProtocol` 实例替换后端工厂，并为每个 `StoreBackend` 配置添加显式 `namespace`：

   ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
   from deepagents import create_deep_agent
   from deepagents.backends import StoreBackend

   # Before (v0.6.x): factory callable, and StoreBackend with no explicit namespace
   agent = create_deep_agent(backend=lambda rt: StoreBackend())  # [!code --]

   # After (v0.7): concrete backend instance with an explicit namespace
   agent = create_deep_agent(backend=StoreBackend(namespace=lambda rt: (rt.server_info.user.identity,)))  # [!code ++]
   ```

   同时更新调用，使用当前的 `ls`、`glob`、`grep` 和 `ReadResult` API。

3. 工具输出格式已更改：`ls` 或 `glob` 没有结果时会返回字符串 `No files found`，而不是 `[]`；`read_file` 不再显示 `cat -n` 风格的固定宽度行号栏。请更新解析这些工具输出的代码。

在代码库中查找已删除符号的用法，以及依赖旧输出格式的解析逻辑。执行所需修改，并标出任何需要人工审查的地方。

**2026 年 5 月 12 日**

## `deepagents` v0.6.0 {#deepagents-v060}

* **[`CodeInterpreterMiddleware`](https://docs.langchain.com/oss/python/deepagents/interpreters)**（实验性）：`deepagents` 现支持在受限的 QuickJS 运行时执行代码并以编程方式调用工具。
* `stream_events` 和 `astream_events` 支持 `version="v3"`。详情见[事件流指南](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)。
* **[`DeltaChannel`](https://docs.langchain.com/oss/python/langgraph/pregel#deltachannel)（Beta）**（[博客](https://www.langchain.com/blog/delta-channels-evolving-agent-runtime)）：Deep Agents 现在用 `DeltaChannel` 存储消息历史与智能体文件。它不再把累积值完整序列化到每个检查点，而只保存该步新增的增量，因此即使会话线程很长，检查点也能保持较小。

> [!WARNING]
>
> **一旦有会话线程被持久化，就不支持从 v0.6.0 直接回滚。** Deep Agents v0.6.0 改用 `DeltaChannel` 保存消息历史与智能体文件，其新的检查点格式无法被早期版本读取。降级到旧版 Deep Agents 会把这些通道切回非增量通道，导致现有增量检查点无法读取，进而造成状态重建不完整或不正确。若需回滚，请先用 [delta-channel-dump 恢复脚本](https://github.com/langchain-ai/langgraph/tree/main/examples/delta-channel-dump)迁移受影响的线程，或丢弃这些线程，再降级。一般应避免让已持久化的通道在增量与非增量表示之间切换。详见[版本兼容性与通道变更](https://docs.langchain.com/oss/python/langgraph/pregel.md#version-compatibility-and-rollbacks)。

* **[运行框架配置](https://docs.langchain.com/oss/python/deepagents/profiles.md)**：按供应商或模型注册配置组合（`HarnessProfile`）。选择模型时，`create_deep_agent` 会自动应用相应配置，包括系统提示词调整、工具覆盖、中间件更改及子智能体默认值，无需修改调用处的代码。
* **[`ContextHubBackend`](https://docs.langchain.com/oss/python/deepagents/backends#contexthubbackend)**（[博客](https://www.langchain.com/blog/introducing-context-hub)）：新增由 LangSmith Hub 支持的文件系统后端。技能、记忆及其他保留上下文等智能体文件会保存为 Hub 提交，每次写入都有版本历史，并由 LangSmith 负责持久化，无需单独配置 LangGraph 存储。

**2026 年 5 月 12 日**

## `langchain` v1.3.0 {#langchain-v130}

此版本的 `langchain` 智能体在 `stream_events` 和 `astream_events` 中新增对 `version="v3"` 的支持。详情见[事件流指南](https://docs.langchain.com/oss/python/langchain/event-streaming.md)。

**2026 年 5 月 12 日**

## `langgraph` v1.2.0 {#langgraph-v120}

此版本为节点执行加入更细粒度的控制，包括超时、错误恢复和优雅停机；新增一种可减少长时间运行线程的检查点开销的通道类型；并新增以内容块为核心的流式 API（v3），提供按通道划分的类型化投影。

* **[`DeltaChannel`](https://docs.langchain.com/oss/python/langgraph/pregel#deltachannel)（Beta）**：新通道类型每步只存储增量，不重新序列化完整的累积值。最适合随时间增长的通道，例如长时间运行线程中的消息列表。用 `snapshot_frequency=K` 每 K 步写一次完整快照，以控制读取延迟的上限。

* **[按节点设置超时](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#timeouts)**：通过 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 的 `timeout=` 参数限制单次尝试的耗时。使用 [`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy) 设置固定的实际耗时上限（`run_timeout`），或随进度更新而重置的空闲上限（`idle_timeout`），也可以同时设置两者。超时后，LangGraph 抛出 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)、清除该次尝试的写入，再按重试策略处理。仅适用于异步节点。

* **[节点级错误处理器](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#error-handling)**：给 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 传入 `error_handler=`，在所有重试耗尽后执行恢复函数。处理器收到有类型的 [`NodeError`](https://reference.langchain.com/python/langgraph/errors/NodeError)，并可返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 更新状态并路由到另一个节点，适用于 Saga 或补偿事务模式。

* **[优雅停机](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md#graceful-shutdown)**：等待当前超步结束后，协作停止进行中的运行，保存可恢复的检查点。创建 [`RunControl`](https://reference.langchain.com/python/langgraph/runtime/RunControl) 并在任意线程调用 `request_drain()`。运行会抛出 `GraphDrained`，稍后可用同一配置恢复。

* **新事件流 API（Beta）**：向 `stream_events()` 或 `astream_events()` 传入 `version="v3"`，使用以内容块为核心的协议。它为各通道提供类型化投影（`run.values`、`run.messages`、`run.lifecycle`、`run.subgraphs`），另有可选的转换器处理更新、自定义事件、检查点、任务及调试。`run.messages` 为每次 LLM 调用产生一个 `ChatModelStream`，并提供文本、推理、工具调用和用量的类型化子投影。`version="v1"` 和 `version="v2"` 保持不变。

超时和错误处理器仅适用于 Python；重试策略仍适用于 Python 和 TypeScript。

**2026 年 4 月 7 日**

## `deepagents` v0.5.0 {#deepagents-v050}

* **[异步子智能体](https://docs.langchain.com/oss/python/deepagents/async-subagents.md)**：Deep Agents 能启动非阻塞的后台任务。子智能体并行处理任务时，用户可以继续与主智能体交互。子智能体需要 [LangSmith Deployment](https://docs.langchain.com/langsmith/deployment.md)。

* **多模态支持**：`read_file` 在图像之外，现还支持 PDF、音频和视频文件。

* **后端变更**：Deep Agents 的[后端协议](https://github.com/langchain-ai/deepagents/blob/main/libs/deepagents/deepagents/backends/protocol.py)新增以下向后兼容的改动：
  * 更新 [State 和 Store 后端](https://docs.langchain.com/oss/python/deepagents/backends.md)使用的文件存储格式，支持二进制文件。
  * 改善从后端向工具传递错误的方式。
  * 现可直接实例化 `StateBackend()` 和 `StoreBackend()`。通过工厂指定后端的方式（如 `backend=(lambda rt: StateBackend(rt))`）已弃用。

* **Anthropic 提示词缓存改进**：提高 Anthropic 模型的提示词缓存性能。

**2026 年 3 月 10 日**

## `langgraph` v1.1.0 {#langgraph-v110}

* **类型安全的流式输出（`version="v2"`）**：给 `stream()` 或 `astream()` 传入 `version="v2"`，获得统一的 `StreamPart` 输出。每个片段都有 `type`、`ns` 和 `data` 键。不同模式各有独立的 `TypedDict`，均可从 `langgraph.types` 导入。详见[流式输出文档](https://docs.langchain.com/oss/python/langgraph/streaming.md#stream-output-format-v2)。

* **类型安全的调用（`version="v2"`）**：给 `invoke()` 或 `ainvoke()` 传入 `version="v2"`，获得包含 `.value` 和 `.interrupts` 属性的 `GraphOutput` 对象。详见[调用格式文档](https://docs.langchain.com/oss/python/langgraph/streaming.md#v2-invoke-format)。

* **自动转换为 Pydantic 模型或 dataclass**：使用 `version="v2"` 时，`invoke()` 和 `values` 模式下的流式输出会自动转换成声明的 Pydantic 模型或 dataclass 类型。

* **修复带中断和子图的历史重放**：重放不再复用过期的 `RESUME` 值；子图会为父图的历史状态正确恢复检查点。

* **完全向后兼容**：`version="v2"` 需手动启用。`GraphOutput` 仍支持已弃用的字典式访问，方便逐步迁移。

**2026 年 2 月 10 日**

## `deepagents` v0.4.0 {#deepagents-v040}

* 新增可插拔沙盒的集成包：[`langchain-modal`](https://pypi.org/project/langchain-modal/)、[`langchain-daytona`](https://pypi.org/project/langchain-daytona/) 和 [`langchain-runloop`](https://pypi.org/project/langchain-runloop/)。参阅[沙盒指南](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)及[数据分析示例教程](https://docs.langchain.com/oss/python/deepagents/data-analysis.md)。
* [对话历史摘要](https://docs.langchain.com/oss/python/deepagents/context-engineering.md#summarization)的变更：
  * 现在通过 `wrap_model_call` 事件在模型节点内生成摘要，因此图状态可以保留完整的消息历史。
  * 提高了 token 计数准确性。
  * 如果聊天模型抛出 [`ContextOverflowError`](https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError)（定义于 `langchain-core`），会自动触发摘要。目前 `langchain-anthropic` 和 `langchain-openai` 支持此功能。
* 以 `"openai:"` 为前缀的模型字符串，现在默认使用 Responses API。
  > **使用 Responses API 时禁用数据保留**
  >
  > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
  > from langchain.chat_models import init_chat_model
  >
  > agent = create_deep_agent(
  >     model=init_chat_model(
  >         "openai:...",
  >         use_responses_api=True,
  >         store=False,
  >         include=["reasoning.encrypted_content"],
  >     )
  > )
  > ```

**2025 年 12 月 15 日**

## `langchain` v1.2.0 {#langchain-v120}

* [`create_agent`](https://docs.langchain.com/oss/python/langchain/agents)：通过[工具](https://docs.langchain.com/oss/python/langchain/tools.md)新增的 [`extras`](https://reference.langchain.com/python/langchain/tools) 属性，简化了供应商特有工具参数及定义的支持。例如：
  * Anthropic 的[编程式工具调用](https://docs.langchain.com/oss/python/integrations/chat/anthropic#programmatic-tool-calling)、[工具搜索](https://docs.langchain.com/oss/python/integrations/chat/anthropic#tool-search)等供应商专属配置。
  * [Anthropic](https://docs.langchain.com/oss/python/integrations/chat/anthropic#built-in-tools)、[OpenAI](https://docs.langchain.com/oss/python/integrations/chat/openai#responses-api)等供应商支持的由客户端执行的内置工具。
* 智能体的 `response_format` 支持严格遵循模式，详见 [`ProviderStrategy`](https://docs.langchain.com/oss/python/langchain/structured-output#provider-strategy) 文档。

**2025 年 12 月 8 日**

## `langchain-google-genai` v4.0.0 {#langchain-google-genai-v400}

Google GenAI 集成已重写，改用 Google 统一的 Generative AI SDK，在同一个接口中访问 Gemini API 和 Gemini Enterprise Agent Platform。此次变更包含少量不兼容改动，`langchain-google-vertexai` 中也有软件包被弃用。

详情见完整的[发布说明和迁移指南](https://github.com/langchain-ai/langchain-google/discussions/1422)。

**2025 年 11 月 25 日**

## `langchain` v1.1.0 {#langchain-v110}

* [模型能力描述](https://docs.langchain.com/oss/python/langchain/models.md#model-profiles)：聊天模型现在通过 `.profile` 属性提供支持的功能和能力。数据来自提供模型能力数据的开源项目 [models.dev](https://models.dev)。
* [摘要中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#summarization)：新增灵活的触发条件，可根据模型能力描述及上下文生成摘要。
* [结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output.md)：现可从模型能力描述推断是否支持 `ProviderStrategy`（模型原生的结构化输出）。
* [为 `create_agent` 传入 `SystemMessage`](https://docs.langchain.com/oss/python/langchain/middleware/custom#dynamic-prompt)：`create_agent` 的 `system_prompt` 参数可以直接接收 `SystemMessage` 实例，因而支持缓存控制和结构化内容块等高级功能。
* [模型重试中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in.md#model-retry)：新增中间件，按可配置的指数退避机制自动重试失败的模型调用。
* [内容审核中间件](https://docs.langchain.com/oss/python/integrations/middleware/openai#content-moderation)：OpenAI 内容审核中间件，用于检测和处理智能体交互中的不安全内容。支持检查用户输入、模型输出及工具结果。

**2025 年 10 月 20 日**

## v1.0.0 {#v100}

### `langchain` {#langchain}

* [发布说明](https://docs.langchain.com/oss/python/releases/langchain-v1.md)
* [迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1.md)

### `langgraph` {#langgraph}

* [发布说明](https://docs.langchain.com/oss/python/releases/langgraph-v1.md)
* [迁移指南](https://docs.langchain.com/oss/python/migrate/langgraph-v1.md)

遇到问题或想反馈意见时，欢迎[提交问题](https://github.com/langchain-ai/docs/issues/new?template=01-langchain.yml)，帮助改进文档。v0.x 文档请查看[存档内容](https://github.com/langchain-ai/langchain/tree/v0.3/docs/docs)及 [API 参考](https://reference.langchain.com/v0.3/python/)。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/python/releases/changelog.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
