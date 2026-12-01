---
source: https://reference.langchain.com/python/langchain/middleware
title: 中间件
kind: module
descriptionZh: 查阅内置中间件类、用于编写自定义中间件的装饰器，以及相关类型和实用工具。
qualifiedName: langchain.agents.middleware
sourceDate: 2026-11-14
status: translated
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 中间件类 {#middleware-classes}

LangChain 为常见的智能体使用场景提供了以下内置中间件：

| 类 | 说明 |
| --- | --- |
| [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) | 接近词元上限时，自动总结对话历史 |
| [`HumanInTheLoopMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware) | 暂停执行，等待人工审批工具调用 |
| [`ModelCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware) | 限制模型调用次数，避免支出过高 |
| [`ToolCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware) | 限制调用次数，以控制工具执行 |
| [`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware) | 主模型调用失败时，自动切换到备用模型 |
| [`PIIMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware) | 检测并处理个人可识别信息（PII） |
| [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware) | 让智能体能够规划和跟踪任务 |
| [`LLMToolSelectorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware) | 在调用主模型之前，先用大语言模型筛选相关工具 |
| [`ToolRetryMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware) | 按指数退避策略自动重试失败的工具调用 |
| [`LLMToolEmulator`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator) | 测试时使用大语言模型模拟工具执行 |
| [`ContextEditingMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware) | 通过裁剪或清除工具调用记录来管理对话上下文 |
| [`ShellToolMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware) | 为智能体提供可持续使用的 Shell 会话，以执行命令 |
| [`FilesystemFileSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/file_search/FilesystemFileSearchMiddleware) | 提供在文件系统中搜索文件的 Glob 和 Grep 工具 |
| [`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware) | 用于创建自定义中间件的基类 |

## 装饰器 {#decorators}

使用以下装饰器创建自定义中间件：

| 装饰器 | 说明 |
| --- | --- |
| [`@before_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_agent) | 在智能体开始运行前执行逻辑 |
| [`@before_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/before_model) | 在每次调用模型前执行逻辑 |
| [`@after_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_model) | 在每次收到模型响应后执行逻辑 |
| [`@after_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/after_agent) | 在智能体运行结束后执行逻辑 |
| [`@wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call) | 包装并拦截模型调用 |
| [`@wrap_tool_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call) | 包装并拦截工具调用 |
| [`@dynamic_prompt`](https://reference.langchain.com/python/langchain/agents/middleware/types/dynamic_prompt) | 根据请求上下文动态生成系统提示词 |
| [`@hook_config`](https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config) | 配置钩子的行为，例如条件路由 |

## 类型与实用工具 {#types-and-utilities}

编写中间件时常用的核心类型：

| 类型 | 说明 |
| --- | --- |
| [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState) | 存放智能体运行时的状态 |
| [`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest) | 传给模型调用的请求信息 |
| [`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse) | 模型调用返回的响应信息 |
| [`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit) | 用于从上下文中清除工具调用记录 |
| [`InterruptOnConfig`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/InterruptOnConfig) | 配置为等待人工介入而触发的中断 |

[`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 使用的类型：

| 类型 | 说明 |
| --- | --- |
| [`ContextSize`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize) | 用于表示上下文大小的联合类型 |
| [`ContextFraction`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextFraction) | 达到总上下文大小的指定比例时进行摘要 |
| [`ContextTokens`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextTokens) | 达到指定词元数时进行摘要 |
| [`ContextMessages`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextMessages) | 达到指定消息数时进行摘要 |
