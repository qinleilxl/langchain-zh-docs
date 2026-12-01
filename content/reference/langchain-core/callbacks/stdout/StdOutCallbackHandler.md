---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler"
title: "StdOutCallbackHandler"
qualifiedName: "langchain_core.callbacks.stdout.StdOutCallbackHandler"
descriptionZh: "将内容写到标准输出的回调处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/stdout.py#L16"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将内容写到标准输出的回调处理器。

## 签名 {#signature}

```python
StdOutCallbackHandler(color: str | None=None)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="color"></span>`color` | `str \| None` | 否 | 输出文本所用的颜色。默认值：`None`。 |

## 继承关系 {#extends}

- [`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    color: str | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `color` | `str \| None` |

## 属性 {#properties}

- <span id="member-color-0"></span>[`color`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/color)：写入标准输出的文本所用的颜色。

## 方法 {#methods}

- <span id="member-on_chain_start-0"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_chain_start)：打印即将进入链的提示。
- <span id="member-on_chain_end-1"></span>[`on_chain_end()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_chain_end)：打印链已运行结束的提示。
- <span id="member-on_agent_action-2"></span>[`on_agent_action()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_agent_action)：智能体发出动作时调用。
- <span id="member-on_tool_end-3"></span>[`on_tool_end()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_tool_end)：如果还不是最后一个动作，则打印观察结果。
- <span id="member-on_text-4"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_text)：智能体结束时调用。
- <span id="member-on_agent_finish-5"></span>[`on_agent_finish()`](https://reference.langchain.com/python/langchain-core/callbacks/stdout/StdOutCallbackHandler/on_agent_finish)：智能体结束运行时调用。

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
- <span id="inherited-LLMManagerMixin-on_llm_end-1"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_end)
- <span id="inherited-LLMManagerMixin-on_llm_error-2"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)
- <span id="inherited-LLMManagerMixin-on_stream_event-3"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)

### `ChainManagerMixin`

- <span id="inherited-ChainManagerMixin-on_chain_error-0"></span>[`on_chain_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ChainManagerMixin/on_chain_error)

### `ToolManagerMixin`

- <span id="inherited-ToolManagerMixin-on_tool_error-0"></span>[`on_tool_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/ToolManagerMixin/on_tool_error)

### `RetrieverManagerMixin`

- <span id="inherited-RetrieverManagerMixin-on_retriever_error-0"></span>[`on_retriever_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_error)
- <span id="inherited-RetrieverManagerMixin-on_retriever_end-1"></span>[`on_retriever_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_end)

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_llm_start)
- <span id="inherited-CallbackManagerMixin-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_chat_model_start)
- <span id="inherited-CallbackManagerMixin-on_retriever_start-2"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)
- <span id="inherited-CallbackManagerMixin-on_tool_start-3"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_tool_start)

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_retry-0"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)
- <span id="inherited-RunManagerMixin-on_custom_event-1"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)
