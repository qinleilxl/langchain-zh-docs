---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_selection"
title: "tool_selection"
qualifiedName: "langchain.agents.middleware.tool_selection"
descriptionZh: "使用大语言模型筛选工具的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_selection.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

使用大语言模型筛选工具的中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/logger)：工具筛选模块使用的标准库日志记录器。
- <span id="member-DEFAULT_SYSTEM_PROMPT-2"></span>[`DEFAULT_SYSTEM_PROMPT`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/DEFAULT_SYSTEM_PROMPT)：工具筛选模型的默认系统提示词，要求选出最适合回答用户问题的工具。

## 函数 {#functions}

- <span id="member-internal_call_metadata-0"></span>[`internal_call_metadata()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/internal_call_metadata)：返回用于标记中间件内部模型调用的元数据。
- <span id="member-init_chat_model-1"></span>[`init_chat_model()`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-LLMToolSelectorMiddleware-4"></span>[`LLMToolSelectorMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware)：在调用主模型前，先用大语言模型筛选相关工具。

## 类型别名 {#type-aliases}

- <span id="member-OnParsingFailure-0"></span>[`OnParsingFailure`](https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/OnParsingFailure)：选择模型持续返回格式错误的响应时采取的行为。
