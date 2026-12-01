---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base"
title: "base"
qualifiedName: "langchain_core.callbacks.base"
descriptionZh: "LangChain 回调处理器的基础接口。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LangChain 回调处理器的基础接口。

## 类 {#classes}

- <span id="member-AgentAction-0"></span>[`AgentAction`](https://reference.langchain.com/python/langchain-core/agents/AgentAction)
- <span id="member-AgentFinish-1"></span>[`AgentFinish`](https://reference.langchain.com/python/langchain-core/agents/AgentFinish)
- <span id="member-Document-2"></span>[`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document)：保存一段文本及其元数据。
- <span id="member-BaseMessage-3"></span>[`BaseMessage`](https://reference.langchain.com/python/langchain-core/messages/base/BaseMessage)：聊天模型输入和输出消息的抽象基类。
- <span id="member-ChatGenerationChunk-4"></span>[`ChatGenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGenerationChunk)
- <span id="member-GenerationChunk-5"></span>[`GenerationChunk`](https://reference.langchain.com/python/langchain-core/outputs/generation/GenerationChunk)
- <span id="member-LLMResult-6"></span>[`LLMResult`](https://reference.langchain.com/python/langchain-core/outputs/llm_result/LLMResult)
- <span id="member-RetrieverManagerMixin-7"></span>[`RetrieverManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin)：提供 `Retriever` 回调的混入类。
- <span id="member-LLMManagerMixin-8"></span>[`LLMManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin)：提供 LLM 回调的混入类。
- <span id="member-ChainManagerMixin-9"></span>[`ChainManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin)：提供链回调的混入类。
- <span id="member-ToolManagerMixin-10"></span>[`ToolManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin)：提供工具回调的混入类。
- <span id="member-CallbackManagerMixin-11"></span>[`CallbackManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin)：供回调管理器使用的混入类。
- <span id="member-RunManagerMixin-12"></span>[`RunManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin)：供运行管理器使用的混入类。
- <span id="member-BaseCallbackHandler-13"></span>[`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：回调处理器的基类。
- <span id="member-AsyncCallbackHandler-14"></span>[`AsyncCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler)：异步回调处理器的基类。
- <span id="member-BaseCallbackManager-15"></span>[`BaseCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackManager)：回调管理器的基类。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)：用于配置回调的类型别名。可传入处理器列表、回调管理器或 `None`。
