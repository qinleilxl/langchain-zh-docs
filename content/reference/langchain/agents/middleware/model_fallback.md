---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_fallback"
title: "model_fallback"
qualifiedName: "langchain.agents.middleware.model_fallback"
descriptionZh: "智能体的模型回退中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_fallback.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体的模型回退中间件。

如果外层缓存中间件修改了请求，修改会发生在回退循环之前。切换到另一家提供商时，沿用原提供商专用的缓存设置可能引发 API 错误。因此，每次尝试备用模型时，中间件都会移除该模型不支持的 Anthropic 或 Fireworks 缓存设置，同时保留所选备用模型支持的设置。

这些提供商相关的规则放在回退中间件中，因为回退期间不会再次运行外层缓存中间件，后者无法自行清理之前的修改。

## 属性 {#properties}

- <span id="member-ResponseT-0"></span>[`ResponseT`](https://reference.langchain.com/python/langchain/agents/middleware/types/ResponseT)：表示结构化响应类型的类型变量；未指定时默认为 `Any`。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/logger)：此模块通过 `logging.getLogger(__name__)` 获取的日志记录器。

## 函数 {#functions}

- <span id="member-init_chat_model-0"></span>[`init_chat_model()`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-ModelRequest-2"></span>[`ModelRequest`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest)：智能体发起模型调用时使用的请求信息。
- <span id="member-ModelResponse-3"></span>[`ModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ModelResponse)：模型执行结果，包含消息和可选的结构化输出。
- <span id="member-ModelFallbackMiddleware-4"></span>[`ModelFallbackMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware)：主模型调用失败时，按所给顺序尝试备用聊天模型。
