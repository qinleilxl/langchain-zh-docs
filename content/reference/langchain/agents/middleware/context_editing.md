---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing"
title: "context_editing"
qualifiedName: "langchain.agents.middleware.context_editing"
descriptionZh: "用于编辑上下文的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于编辑上下文的中间件。

对话超过可配置的 token 阈值后清理较早的工具结果，行为与 Anthropic 的上下文编辑功能类似。

此实现不依赖特定模型，可与任何 LangChain 聊天模型配合使用。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-DEFAULT_TOOL_PLACEHOLDER-1"></span>[`DEFAULT_TOOL_PLACEHOLDER`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/DEFAULT_TOOL_PLACEHOLDER)：工具输出被清理后显示的默认占位文本：`'[cleared]'`。
- <span id="member-TokenCounter-2"></span>[`TokenCounter`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/TokenCounter)：计算消息序列 token 数的可调用类型，接收 `BaseMessage` 序列并返回整数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-ContextEdit-4"></span>[`ContextEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEdit)：描述上下文编辑策略的协议。
- <span id="member-ClearToolUsesEdit-5"></span>[`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit)：配置如何在超过 token 阈值时清理工具输出。
- <span id="member-ContextEditingMiddleware-6"></span>[`ContextEditingMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware)：自动清理工具结果，控制模型上下文的大小。
