---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler"
title: "UsageMetadataCallbackHandler"
qualifiedName: "langchain_core.callbacks.usage.UsageMetadataCallbackHandler"
descriptionZh: "跟踪 `AIMessage.usage_metadata` 的回调处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/usage.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

跟踪 `AIMessage.usage_metadata` 的回调处理器。

## 签名 {#signature}

```python
UsageMetadataCallbackHandler()
```

## 说明 {#description}

**示例**

```python
from langchain.chat_models import init_chat_model
from langchain_core.callbacks import UsageMetadataCallbackHandler

llm_1 = init_chat_model(model="openai:gpt-5.5")
llm_2 = init_chat_model(model="anthropic:claude-haiku-4-5-20251001")

callback = UsageMetadataCallbackHandler()
result_1 = llm_1.invoke("Hello", config={"callbacks": [callback]})
result_2 = llm_2.invoke("Hello", config={"callbacks": [callback]})
callback.usage_metadata
```

**自 `langchain-core` 0.3.49 起提供**

## 继承关系 {#extends}

- [`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
) -> None:
    ...
```

回调会读取聊天模型生成的 `AIMessage`，只有消息包含用量元数据和模型名称时才会累计。示例需配置相应的模型集成和凭据。

## 属性 {#properties}

- <span id="member-usage_metadata-0"></span>[`usage_metadata`](https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler/usage_metadata)：按模型名称汇总的用量元数据字典，初始为空。

## 方法 {#methods}

- <span id="member-on_llm_end-0"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/usage/UsageMetadataCallbackHandler/on_llm_end)：模型运行结束时收集并汇总词元用量。

## 继承的成员 {#inherited-members}

### `BaseCallbackHandler`

- <span id="inherited-BaseCallbackHandler-raise_error-0"></span>[`raise_error`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/raise_error)
- <span id="inherited-BaseCallbackHandler-run_inline-1"></span>[`run_inline`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/run_inline)
- <span id="inherited-BaseCallbackHandler-ignore_llm-2"></span>[`ignore_llm`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_llm)
- <span id="inherited-BaseCallbackHandler-ignore_retry-3"></span>[`ignore_retry`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retry)
- <span id="inherited-BaseCallbackHandler-ignore_chain-4"></span>[`ignore_chain`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chain)
- <span id="inherited-BaseCallbackHandler-ignore_agent-5"></span>[`ignore_agent`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_agent)
- <span id="inherited-BaseCallbackHandler-ignore_retriever-6"></span>[`ignore_retriever`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_retriever)
- <span id="inherited-BaseCallbackHandler-ignore_chat_model-7"></span>[`ignore_chat_model`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_chat_model)
- <span id="inherited-BaseCallbackHandler-ignore_custom_event-8"></span>[`ignore_custom_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler/ignore_custom_event)

### `LLMManagerMixin`

- <span id="inherited-LLMManagerMixin-on_llm_new_token-0"></span>[`on_llm_new_token()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_new_token)
- <span id="inherited-LLMManagerMixin-on_llm_error-1"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)
- <span id="inherited-LLMManagerMixin-on_stream_event-2"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)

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
