---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search"
title: "provider_tool_search"
qualifiedName: "langchain.agents.middleware.provider_tool_search"
descriptionZh: "提供商端工具搜索中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/provider_tool_search.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

提供商端工具搜索中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-ProviderToolSearchMiddleware-4"></span>[`ProviderToolSearchMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware)：通过提供商原生的工具搜索功能延迟加载指定的工具。

## 类型别名 {#type-aliases}

- <span id="member-ToolIdentifier-0"></span>[`ToolIdentifier`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ToolIdentifier)：可通过提供商端工具搜索延迟加载的工具名称或工具实例。
