---
kind: "module"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator"
title: "tool_emulator"
qualifiedName: "langchain.agents.middleware.tool_emulator"
descriptionZh: "用于测试的工具模拟中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_emulator.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于测试的工具模拟中间件。

## 函数 {#functions}

- <span id="member-internal_call_metadata-0"></span>[`internal_call_metadata()`](https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/internal_call_metadata)：返回用于标记中间件内部模型调用的元数据。
- <span id="member-init_chat_model-1"></span>[`init_chat_model()`](https://reference.langchain.com/python/langchain/chat_models/base/init_chat_model)：使用统一入口初始化聊天模型，可固定模型，也可以在调用时切换模型和参数。

## 类 {#classes}

- <span id="member-AgentMiddleware-0"></span>[`AgentMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)：中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
- <span id="member-AgentState-1"></span>[`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)：定义 LangChain 智能体图的基础状态，包括消息、可选的跳转指令和结构化输出。
- <span id="member-LLMToolEmulator-2"></span>[`LLMToolEmulator`](https://reference.langchain.com/python/langchain/agents/middleware/tool_emulator/LLMToolEmulator)：用大语言模型模拟指定工具的执行结果，而不实际调用这些工具。
