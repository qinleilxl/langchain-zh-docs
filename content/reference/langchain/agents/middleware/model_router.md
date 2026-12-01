---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_router"
title: "model_router"
qualifiedName: "langchain.agents.middleware.model_router"
descriptionZh: "由决策模型驱动的模型路由中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_router.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

由决策模型驱动的模型路由中间件。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)："表示结构化响应类型的类型变量；未指定时默认为 `Any`。"

## 函数 {#functions}

- <span id="member-init_chat_model-0"></span>[`init_chat_model()`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)："智能体发起模型调用时使用的请求信息。"
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)："模型执行结果，包含消息和可选的结构化输出。"
- <span id="member-ModelChoice-4"></span>[`ModelChoice`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelChoice)：可供路由器选择的模型及其选择标准。
- <span id="member-ModelRouterMiddleware-5"></span>[`ModelRouterMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_router/ModelRouterMiddleware)：根据决策模型的 `Choice` 回答选择智能体使用的模型。
