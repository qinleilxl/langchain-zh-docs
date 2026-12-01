---
source: https://reference.langchain.com/python/deepagents/graph/create_deep_agent
title: create_deep_agent
kind: function
descriptionZh: 创建 Deep Agent，并配置模型、文件后端、技能、记忆、子智能体和中间件。
status: translated
qualifiedName: deepagents.graph.create_deep_agent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/graph.py#L296
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

创建一个 Deep Agent。

默认提供以下工具能力：

- `ls`、`read_file`、`write_file`、`edit_file`、`glob`、`grep`：文件操作。
- `execute`：运行 Shell 命令。
- `task`：调用子智能体。

后端实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol) 时，`execute` 可以运行 Shell 命令。非执行后端不会向模型暴露该工具；如果直接调用已注册但不可执行的 `execute`，工具会返回错误。

## 签名 {#signature}

```python
create_deep_agent(
    model: str | BaseChatModel | None = None,
    tools: Sequence[BaseTool | Callable | dict[str, Any]] | None = None,
    *,
    system_prompt: str | SystemMessage | None = None,
    middleware: Sequence[AgentMiddleware[StateT_co, ContextT]] = (),
    subagents: Sequence[SubAgent | CompiledSubAgent | AsyncSubAgent] | None = None,
    skills: list[str] | None = None,
    memory: list[str] | None = None,
    permissions: list[FilesystemPermission] | None = None,
    backend: BackendProtocol | None = None,
    interrupt_on: dict[str, bool | InterruptOnConfig] | None = None,
    response_format: ResponseFormat[ResponseT] | type[ResponseT] | dict[str, Any] | None = None,
    state_schema: type[DeepAgentState] | None = None,
    context_schema: type[ContextT] | None = None,
    checkpointer: Checkpointer | None = None,
    store: BaseStore | None = None,
    debug: bool = False,
    name: str | None = None,
    cache: BaseCache | None = None,
) -> CompiledStateGraph[AgentState[ResponseT], ContextT, InputAgentState, OutputAgentState[ResponseT]]
```

## 参数 {#parameters}

### `model` {#model}

类型：`str | BaseChatModel | None`。可选。默认值：`None`。

要使用的模型。可以传入 `provider:model` 字符串，例如 `openai:gpt-5.5`；支持的值见 [`init_chat_model`](https://reference.langchain.com/python/langchain/chat_models/init_chat_model)。也可直接传入已初始化的 [`BaseChatModel`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel) 实例。

> **弃用：** 请显式指定模型。自 `0.5.3` 起，传入 `model=None`（依赖默认模型 `claude-sonnet-4-6`）已被弃用；`deepagents==1.0.0` 将移除这一行为，参数类型将从 `BaseChatModel | str | None` 改为 `BaseChatModel | str`。参阅[模型指南](https://docs.langchain.com/oss/python/deepagents/models)。
>
> **OpenAI 模型与数据保留：** `openai:` 模型默认使用 OpenAI Responses API。若要改用 Chat Completions，请用 `init_chat_model("openai:...", use_responses_api=False)` 初始化，然后传入模型实例。若要用 Responses API 但禁用数据保留，请用 `init_chat_model("openai:...", use_responses_api=True, store=False, include=["reasoning.encrypted_content"])` 初始化后传入实例。

### `tools` {#tools}

类型：`Sequence[BaseTool | Callable | dict[str, Any]] | None`。可选。默认值：`None`。

额外提供给智能体的工具，会和上述内置工具（文件系统工具、`execute`、`task`）合并。此参数只能添加工具，不能移除内置工具。

若要让模型看不到某个内置工具，请注册带有 `excluded_tools` 的 [`HarnessProfile`](https://reference.langchain.com/python/deepagents/profiles/harness/harness_profiles/HarnessProfile)。若要完全不注册某个内置文件系统工具，请传入自己的 [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)，并设置 `tools=[...]`。

### `system_prompt` {#system_prompt}

类型：`str | SystemMessage | None`。可选。默认值：`None`。

调用方提供的系统指令（`USER`），放在发给模型的系统提示词最前面。编写的提示词按 `USER`、`BASE`、`SUFFIX` 的顺序拼接，段落之间用空行分隔。除非当前 [`HarnessProfile`](https://reference.langchain.com/python/deepagents/profiles/harness/harness_profiles/HarnessProfile) 定义了 `base_system_prompt`，否则 `BASE` 为空；`SUFFIX` 是该配置的可选 `system_prompt_suffix`。

如果传入 `None`，且配置也没有 `base_system_prompt` 或 `system_prompt_suffix`，则用户与运行框架提供的系统提示词内容为空。

传入 `SystemMessage` 会保留其现有内容块上的 `cache_control` 标记，可用于显式设置 Anthropic 提示词缓存断点。如果运行框架配置有提示词内容，组装好的 `BASE` 和 `SUFFIX` 会作为一个额外文本块追加在调用方的内容块之后。参阅[提示词组装](https://docs.langchain.com/oss/deepagents/customization#prompt-assembly)。

### `middleware` {#middleware}

类型：`Sequence[AgentMiddleware[StateT_co, ContextT]]`。可选。默认值：`()`。

附加中间件，放在基础中间件之后、末尾中间件之前。替换 `FilesystemMiddleware` 时，如果没有为替换项配置权限，它会继承智能体权限；双方都配置了非空但冲突的规则，会抛出 `ValueError`。

基础中间件依次为：

1. [`FilesystemMiddleware`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemMiddleware)
2. [`SubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgentMiddleware)（如果有内联同步子智能体，包括声明式 `SubAgent` 或 `CompiledSubAgent`）
3. `SummarizationMiddleware`
4. [`PatchToolCallsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware)
5. [`AsyncSubAgentMiddleware`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgentMiddleware)（如果提供了异步子智能体）

本参数传入的中间件插在这里。其后依次为：

1. 运行框架配置中的 `extra_middleware`（如果有）
2. [`SkillsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware)（设置了 `skills` 时）
3. `AnthropicPromptCachingMiddleware`（始终添加，在非 Anthropic 模型上不生效）
4. [`BedrockPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-aws/middleware/prompt_caching/BedrockPromptCachingMiddleware)（安装了 `langchain-aws` 时添加，在非 Bedrock 模型上不生效）
5. [`FireworksPromptCachingMiddleware`](https://reference.langchain.com/python/integrations/langchain_fireworks/middleware/prompt_caching/FireworksPromptCachingMiddleware)（安装了 `langchain-fireworks` 时添加，在非 Fireworks 模型上不生效）
6. [`MemoryMiddleware`](https://reference.langchain.com/python/deepagents/middleware/memory/MemoryMiddleware)（设置了 `memory` 时）
7. `HumanInTheLoopMiddleware`（设置了 `interrupt_on` 时）
8. `UnsupportedContentMiddleware`
9. `ModelRefusalMiddleware`
10. `_ToolExclusionMiddleware`（运行框架配置有 `excluded_tools` 时）

`SkillsMiddleware` 位于用户和运行框架配置提供的中间件之后，所以技能工具的披露逻辑看到的是压缩后的会话，以及经过回退或路由中间件后实际调用的模型。这里传入的中间件先运行，因此其 `before_agent`、`before_model` 看不到刚加载的 `skills_metadata`，其 `wrap_model_call` 也不能编辑系统提示词中的技能段。不过，如果传入中间件的 `name` 为 `"SkillsMiddleware"`，仍会在原位替换它。

堆栈组装后，会按配置里的 `excluded_middleware` 过滤。类条目匹配精确类型，字符串条目匹配完整的 `AgentMiddleware.name`（例如，`"SummarizationMiddleware"` 按公开别名移除摘要中间件）。没有匹配项会抛出 `ValueError`；尝试排除运行框架保护的中间件（如 `FilesystemMiddleware` 或 `SubAgentMiddleware`）也会抛出该错误。

若不需要 `task` 工具，在当前运行框架配置中设置 `general_purpose_subagent=GeneralPurposeSubagentProfile(enabled=False)`，同时不要通过 `subagents=` 传入同步子智能体。异步子智能体不受影响。

具有 `bind_backend` 方法的中间件（例如实现 `BackendConsumer` 的中间件）会在构建智能体前收到 `backend` 实例。声明式子智能体自己的中间件也会收到该后端。

### `subagents` {#subagents}

类型：`Sequence[SubAgent | CompiledSubAgent | AsyncSubAgent] | None`。可选。默认值：`None`。

主智能体可以调用的子智能体配置，支持三种形式：

- [`SubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent)：声明式同步配置，通过 `task` 工具调用。应提供 `name` 和 `description`，还可覆盖 `system_prompt`、`tools`、`model`、`middleware`、`interrupt_on`、`skills`、`permissions`、`response_format`。中断配置的继承与覆盖规则见下文。
- [`CompiledSubAgent`](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent)：预编译的可运行子智能体。也通过 `task` 暴露，但提供的是已经构建好的 `runnable`，不是声明式的提示词和工具配置。
- [`AsyncSubAgent`](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent)：远程或后台子智能体。根据 `graph_id`（以及可选的 `url`、`headers`）识别，交给 `AsyncSubAgentMiddleware` 而非 `SubAgentMiddleware` 处理。应提供 `name`、`description`、`graph_id`，可选 `url` 和 `headers`。它以后台任务方式运行，并提供启动、查看、更新、取消和列出任务的异步子智能体工具。

`SubAgent` 的 `mode="fork"` 为实验功能。分叉模式延续父智能体的对话并重建其系统提示词，不会从隔离的对话开始。分叉子智能体不能定义自己的 `skills`。本页上游说明称子智能体自己的 `system_prompt` 会追加到继承提示词之后；在[此版本的实现](https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L419)中，父级系统提示词保持不变，子智能体的指令在已继承的对话之后随任务消息传入。

若没有名为 `general-purpose` 的子智能体，系统会自动添加一个默认通用同步子智能体，除非当前运行框架配置禁用它。如果既没有传入同步子智能体，也通过 `general_purpose_subagent=GeneralPurposeSubagentProfile(enabled=False)` 禁用了默认值，则不会暴露 `task` 工具。异步子智能体独立运行。

### `skills` {#skills}

类型：`list[str] | None`。可选。默认值：`None`。

技能来源路径列表，例如 `["/skills/user/", "/skills/project/"]`。路径必须使用 POSIX 格式（正斜杠），相对于后端的根目录。使用默认的 `StateBackend` 时，通过 `invoke(files={...})` 提供技能文件；使用 `FilesystemBackend` 时，从磁盘上相对于 `root_dir` 的路径加载。同名技能以最后加载的来源为准。

### `memory` {#memory}

类型：`list[str] | None`。可选。默认值：`None`。

要加载的记忆文件（`AGENTS.md`）路径列表，例如 `["/memory/AGENTS.md"]`。显示名称从路径自动生成。智能体启动时加载记忆并将其加入系统提示词。

### `permissions` {#permissions}

类型：`list[FilesystemPermission] | None`。可选。默认值：`None`。

主智能体和子智能体使用的 [`FilesystemPermission`](https://reference.langchain.com/python/deepagents/middleware/filesystem/FilesystemPermission) 规则列表。按声明顺序检查；第一个匹配项生效，无匹配项时允许调用。

- `"allow"`（默认）：执行调用。
- `"deny"`：工具返回权限不足的错误。
- `"interrupt"`：通过 `HumanInTheLoopMiddleware` 暂停调用，等待人工批准。只要有一条中断规则，就会自动添加该中间件。自动生成的中断项与下文的 `interrupt_on` 合并；按工具名匹配时，调用方提供的配置优先。需要 `langchain` 的版本支持 `InterruptOnConfig` 的 `when` 谓词。

子智能体默认继承规则；指定自己的 `permissions` 时，会完整替换父级规则。`FilesystemMiddleware` 在工具层对其内置文件系统工具实施这些权限，而非在后端层；直接访问后端目前不受此参数控制。

### `backend` {#backend}

类型：`BackendProtocol | None`。可选。默认值：`None`。

可选的文件存储和执行后端。传入后端实例，例如 `StateBackend()`。若要执行命令，请使用实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol) 的后端。

### `interrupt_on` {#interrupt_on}

类型：`dict[str, bool | InterruptOnConfig] | None`。可选。默认值：`None`。

工具名到中断配置的映射。遇到指定的工具调用时，暂停智能体并等待人工批准或修改。这一配置始终适用于主智能体。

- 声明式 `SubAgent` 默认继承顶层的 `interrupt_on`；子智能体若另有自己的 `interrupt_on`，则覆盖继承值。
- `CompiledSubAgent` 的可运行对象不继承顶层配置。应在编译后的对象内部配置人工审批。
- 远程 `AsyncSubAgent` 不继承顶层配置。应在远程子智能体上配置其审批行为。

例如，`interrupt_on={"edit_file": True}` 会在每次编辑前暂停。

### `response_format` {#response_format}

类型：`ResponseFormat[ResponseT] | type[ResponseT] | dict[str, Any] | None`。可选。默认值：`None`。

智能体使用的结构化输出格式。

### `state_schema` {#state_schema}

类型：`type[DeepAgentState] | None`。可选。默认值：`None`。

智能体图的自定义状态架构。必须是 [`DeepAgentState`](https://reference.langchain.com/python/deepagents/graph/DeepAgentState) 的 `TypedDict` 子类，这样才能保留 `messages` 内置的 `DeltaChannel` 归约器。

通常优先通过中间件扩展状态，让额外字段的作用域限于实际使用它们的钩子和工具。

传入此值后，它将作为图的基础状态架构，与中间件提供的状态架构合并。为 `task` 工具编译声明式 `SubAgent` 时也会传入它，因此子智能体可读取与父智能体相同的自定义字段。这些子智能体也能将字段写回父级。如果并行的 `task` 调用可能更新同一字段，请为该字段提供归约器，否则该步会因 `InvalidUpdateError` 失败。

`CompiledSubAgent` 已经编译，不会继承此架构；若它们也需要访问这些自定义字段，编译时请使用兼容的状态架构。远程 `AsyncSubAgent` 同样采用远程图上的配置。

```python
from deepagents.graph import DeepAgentState


class MyState(DeepAgentState):
    page_url: str
    file_urls: list[str]


agent = create_deep_agent(model=..., state_schema=MyState)
```

### `context_schema` {#context_schema}

类型：`type[ContextT] | None`。可选。默认值：`None`。

定义不可变的运行级上下文的架构类。直接传给 `create_agent`。

### `checkpointer` {#checkpointer}

类型：`Checkpointer | None`。可选。默认值：`None`。

可选的 `Checkpointer`，用于跨运行持久化智能体状态。直接传给 `create_agent`。

### `store` {#store}

类型：`BaseStore | None`。可选。默认值：`None`。

可选的持久化存储。如果后端使用 `StoreBackend`，则必须提供。直接传给 `create_agent`。

### `debug` {#debug}

类型：`bool`。可选。默认值：`False`。

是否启用调试模式。直接传给 `create_agent`。

### `name` {#name}

类型：`str | None`。可选。默认值：`None`。

智能体的名称。直接传给 `create_agent`。

### `cache` {#cache}

类型：`BaseCache | None`。可选。默认值：`None`。

智能体使用的缓存。直接传给 `create_agent`。

## 返回值 {#returns}

`CompiledStateGraph[AgentState[ResponseT], ContextT, InputAgentState, OutputAgentState[ResponseT]]`

配置完成的 Deep Agent。

## 相关指南 {#related-docs}

- [智能体用户交互协议（AG-UI）](https://docs.langchain.com/oss/python/deepagents/ag-ui)
- [后端](https://docs.langchain.com/oss/python/deepagents/backends)
- [浏览器操作](https://docs.langchain.com/oss/python/deepagents/browser-use)
- [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [自定义 Deep Agents](https://docs.langchain.com/oss/python/deepagents/customization)
