---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_error"
title: "tool_error"
qualifiedName: "langchain.agents.middleware.tool_error"
descriptionZh: "用于智能体的工具错误处理中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_error.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于智能体的工具错误处理中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-OnError-1"></span>[`OnError`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/OnError)：同步处理程序：返回要放入错误 `ToolMessage` 的内容；如返回 `None` 或不返回值，异常会继续向上传播。
- <span id="member-AOnError-2"></span>[`AOnError`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/AOnError)：异步处理程序：返回要放入错误 `ToolMessage` 的内容；如返回 `None` 或不返回值，异常会继续向上传播。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ToolErrorMiddleware-2"></span>[`ToolErrorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware)：将选定的工具执行异常转换为错误 `ToolMessage`，交给模型。
