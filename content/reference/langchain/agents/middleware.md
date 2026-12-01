---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware"
title: "middleware"
qualifiedName: "langchain.agents.middleware"
descriptionZh: "智能体中间件插件的入口，提供内置中间件、钩子装饰器和请求及状态类型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在[智能体](https://docs.langchain.com/oss/python/langchain/agents)中使用[中间件](https://docs.langchain.com/oss/python/langchain/middleware)插件的入口。

## 函数 {#functions}

- <span id="member-configure_trace_policy-0"></span>[`configure_trace_policy()`](https://reference.langchain.com/python/langchain/agents/middleware/_trace_policy/configure_trace_policy)
- <span id="member-after_agent-1"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_agent)：用函数动态创建带有 `after_agent` 钩子的中间件的装饰器。
- <span id="member-after_model-2"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_model)：用函数动态创建带有 `after_model` 钩子的中间件的装饰器。
- <span id="member-before_agent-3"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_agent)：用函数动态创建带有 `before_agent` 钩子的中间件的装饰器。
- <span id="member-before_model-4"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_model)：把函数转换成中间件，在智能体每次调用模型前运行。
- <span id="member-dynamic_prompt-5"></span>[`dynamic_prompt()`](https://reference.langchain.com/python/langchain/agents/middleware/types/dynamic_prompt)：动态生成模型系统提示词的装饰器。
- <span id="member-hook_config-6"></span>[`hook_config()`](https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config)：用于配置中间件方法中钩子行为的装饰器。
- <span id="member-wrap_model_call-7"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call)：将函数转换为包装模型调用的中间件，方便修改请求、处理异常或加工响应。
- <span id="member-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call)：由函数创建带 `wrap_tool_call` 钩子的中间件。

## 类 {#classes}

- <span id="member-AutoModeMiddleware-0"></span>[`AutoModeMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware)
- <span id="member-ClearToolUsesEdit-1"></span>[`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit)
- <span id="member-ContextEditingMiddleware-2"></span>[`ContextEditingMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware)
- <span id="member-FilesystemFileSearchMiddleware-3"></span>[`FilesystemFileSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware)
- <span id="member-HumanInTheLoopMiddleware-4"></span>[`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware)：暂停智能体，在指定工具调用执行前等待人工复核。
- <span id="member-InterruptOnConfig-5"></span>[`InterruptOnConfig`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig)
- <span id="member-ModelCallLimitMiddleware-6"></span>[`ModelCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware)
- <span id="member-ModelFallbackMiddleware-7"></span>[`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)：主模型调用失败时，按所给顺序尝试备用聊天模型。
- <span id="member-ModelRefusalMiddleware-8"></span>[`ModelRefusalMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware)
- <span id="member-ModelRetryMiddleware-9"></span>[`ModelRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware)：模型调用失败时自动重试，并允许配置退避策略的中间件。
- <span id="member-ModelChoice-10"></span>[`ModelChoice`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelChoice)
- <span id="member-ModelRouterMiddleware-11"></span>[`ModelRouterMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware)
- <span id="member-PIIDetectionError-12"></span>[`PIIDetectionError`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIDetectionError)
- <span id="member-PIIMatch-13"></span>[`PIIMatch`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/PIIMatch)
- <span id="member-PIIMiddleware-14"></span>[`PIIMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware)
- <span id="member-ProviderToolSearchMiddleware-15"></span>[`ProviderToolSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware)
- <span id="member-CodexSandboxExecutionPolicy-16"></span>[`CodexSandboxExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy)
- <span id="member-DockerExecutionPolicy-17"></span>[`DockerExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy)
- <span id="member-HostExecutionPolicy-18"></span>[`HostExecutionPolicy`](https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy)
- <span id="member-RedactionRule-19"></span>[`RedactionRule`](https://reference.langchain.com/python/langchain/agents/middleware/_redaction/RedactionRule)
- <span id="member-ShellToolMiddleware-20"></span>[`ShellToolMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware)
- <span id="member-SummarizationMiddleware-21"></span>[`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware)：当对话达到指定的长度阈值时，生成旧消息的摘要，同时保留近期消息。
- <span id="member-TriggerClause-22"></span>[`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause)：通过一个字典定义摘要触发条件，所有填写的阈值都要达到。
- <span id="member-TodoListMiddleware-23"></span>[`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)：为智能体添加 write_todos 工具，用于记录多步任务的计划和进度。
- <span id="member-ToolCallLimitMiddleware-24"></span>[`ToolCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware)
- <span id="member-LLMToolEmulator-25"></span>[`LLMToolEmulator`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator)
- <span id="member-ToolErrorMiddleware-26"></span>[`ToolErrorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware)
- <span id="member-ToolRetryMiddleware-27"></span>[`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware)：对符合条件的工具调用错误自动重试，支持指数退避、随机抖动和自定义失败处理。
- <span id="member-LLMToolSelectorMiddleware-28"></span>[`LLMToolSelectorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware)
- <span id="member-AgentMiddleware-29"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-30"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ExtendedModelResponse-31"></span>[`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)：将模型响应和可选的图状态更新合并为一个返回对象，供模型包装钩子使用。
- <span id="member-InputAgentState-32"></span>[`InputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/InputAgentState)：智能体的输入状态模式。
- <span id="member-ModelRequest-33"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-34"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-OutputAgentState-35"></span>[`OutputAgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/OutputAgentState)：智能体的输出状态模式。

## 类型别名 {#type-aliases}

- <span id="member-ModelCallResult-0"></span>[`ModelCallResult`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelCallResult)：模型调用处理器的返回类型。

## 模块 {#modules}

- <span id="member-tool_error-0"></span>[`tool_error`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error)
- <span id="member-tool_selection-1"></span>[`tool_selection`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection)
- <span id="member-model_refusal-2"></span>[`model_refusal`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal)
- <span id="member-auto_mode-3"></span>[`auto_mode`](https://reference.langchain.com/python/langchain/agents/middleware/auto_mode)
- <span id="member-tool_retry-4"></span>[`tool_retry`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry)：智能体的工具重试中间件。
- <span id="member-model_router-5"></span>[`model_router`](https://reference.langchain.com/python/langchain/agents/middleware/model_router)
- <span id="member-summarization-6"></span>[`summarization`](https://reference.langchain.com/python/langchain/agents/middleware/summarization)
- <span id="member-provider_tool_search-7"></span>[`provider_tool_search`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search)
- <span id="member-shell_tool-8"></span>[`shell_tool`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool)
- <span id="member-model_retry-9"></span>[`model_retry`](https://reference.langchain.com/python/langchain/agents/middleware/model_retry)：智能体的模型重试中间件。
- <span id="member-model_call_limit-10"></span>[`model_call_limit`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit)
- <span id="member-context_editing-11"></span>[`context_editing`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing)
- <span id="member-file_search-12"></span>[`file_search`](https://reference.langchain.com/python/langchain/agents/middleware/file_search)
- <span id="member-model_fallback-13"></span>[`model_fallback`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback)：智能体的模型回退中间件。
- <span id="member-internal_call_transformer-14"></span>[`internal_call_transformer`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer)
- <span id="member-human_in_the_loop-15"></span>[`human_in_the_loop`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop)
- <span id="member-tool_call_limit-16"></span>[`tool_call_limit`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit)
- <span id="member-pii-17"></span>[`pii`](https://reference.langchain.com/python/langchain/agents/middleware/pii)
- <span id="member-todo-18"></span>[`todo`](https://reference.langchain.com/python/langchain/agents/middleware/todo)
- <span id="member-types-19"></span>[`types`](https://reference.langchain.com/python/langchain/agents/middleware/types)：用于中间件和智能体的类型。
- <span id="member-tool_emulator-20"></span>[`tool_emulator`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator)
