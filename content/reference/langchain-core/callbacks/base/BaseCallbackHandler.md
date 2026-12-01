---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler"
title: "BaseCallbackHandler"
qualifiedName: "langchain_core.callbacks.base.BaseCallbackHandler"
descriptionZh: "回调处理器的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L496"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

回调处理器的基类。

## 签名 {#signature}

```python
BaseCallbackHandler()
```

## 继承关系 {#extends}

- [`LLMManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin)
- [`ChainManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin)
- [`ToolManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin)
- [`RetrieverManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin)
- [`CallbackManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin)
- [`RunManagerMixin`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin)

## 属性 {#properties}

- <span id="member-raise_error-0"></span>[`raise_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/raise_error)：处理器发生异常时是否向外抛出。
- <span id="member-run_inline-1"></span>[`run_inline`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/run_inline)：是否在当前执行路径内直接运行回调。
- <span id="member-ignore_llm-2"></span>[`ignore_llm`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_llm)：是否跳过 LLM 相关的回调，默认不跳过。
- <span id="member-ignore_retry-3"></span>[`ignore_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retry)：是否忽略重试回调。
- <span id="member-ignore_chain-4"></span>[`ignore_chain`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chain)：是否跳过链运行相关的回调，默认不跳过。
- <span id="member-ignore_agent-5"></span>[`ignore_agent`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_agent)：是否忽略智能体回调。
- <span id="member-ignore_retriever-6"></span>[`ignore_retriever`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retriever)：是否忽略检索器回调。
- <span id="member-ignore_chat_model-7"></span>[`ignore_chat_model`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chat_model)：是否忽略聊天模型回调。
- <span id="member-ignore_custom_event-8"></span>[`ignore_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_custom_event)：是否忽略自定义事件。

## 继承的成员 {#inherited-members}

### `LLMManagerMixin`

- <span id="inherited-LLMManagerMixin-on_llm_new_token-0"></span>[`on_llm_new_token()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_new_token)
- <span id="inherited-LLMManagerMixin-on_llm_end-1"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_end)
- <span id="inherited-LLMManagerMixin-on_llm_error-2"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)
- <span id="inherited-LLMManagerMixin-on_stream_event-3"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)

### `ChainManagerMixin`

- <span id="inherited-ChainManagerMixin-on_chain_end-0"></span>[`on_chain_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_end)
- <span id="inherited-ChainManagerMixin-on_chain_error-1"></span>[`on_chain_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_error)
- <span id="inherited-ChainManagerMixin-on_agent_action-2"></span>[`on_agent_action()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_action)
- <span id="inherited-ChainManagerMixin-on_agent_finish-3"></span>[`on_agent_finish()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_agent_finish)

### `ToolManagerMixin`

- <span id="inherited-ToolManagerMixin-on_tool_end-0"></span>[`on_tool_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_end)
- <span id="inherited-ToolManagerMixin-on_tool_error-1"></span>[`on_tool_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_error)

### `RetrieverManagerMixin`

- <span id="inherited-RetrieverManagerMixin-on_retriever_error-0"></span>[`on_retriever_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_error)
- <span id="inherited-RetrieverManagerMixin-on_retriever_end-1"></span>[`on_retriever_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_end)

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)
- <span id="inherited-CallbackManagerMixin-on_chain_start-3"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chain_start)
- <span id="inherited-CallbackManagerMixin-on_tool_start-4"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_text-0"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_text)
- <span id="inherited-RunManagerMixin-on_retry-1"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)
- <span id="inherited-RunManagerMixin-on_custom_event-2"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)
