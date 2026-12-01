---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit"
title: "tool_call_limit"
qualifiedName: "langchain.agents.middleware.tool_call_limit"
descriptionZh: "管理智能体工具调用次数上限的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

管理智能体工具调用次数上限的中间件。

## 属性 {#properties}

- <span id="member-PrivateStateAttr-0"></span>[`PrivateStateAttr`](https://reference.langchain.com/python/langchain/agents/middleware/types/PrivateStateAttr)："标记状态字段仅供当前中间件内部使用的注解。"
- <span id="member-ResponseT-1"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)："表示结构化响应类型的类型变量；未指定时默认为 `Any`。"
- <span id="member-ExitBehavior-2"></span>[`ExitBehavior`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ExitBehavior)：超出工具调用次数上限时的执行方式。

## 函数 {#functions}

- <span id="member-hook_config-0"></span>[`hook_config()`](https://reference.langchain.com/python/langchain/agents/middleware/types/hook_config)："用于配置中间件方法中钩子行为的装饰器。"

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ToolCallLimitState-2"></span>[`ToolCallLimitState`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitState)：`ToolCallLimitMiddleware` 使用的状态模式。
- <span id="member-ToolCallLimitExceededError-3"></span>[`ToolCallLimitExceededError`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitExceededError)：超出工具调用次数上限时抛出的异常。
- <span id="member-ToolCallLimitMiddleware-4"></span>[`ToolCallLimitMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware)：统计智能体运行中的工具调用次数，并执行上限限制。
