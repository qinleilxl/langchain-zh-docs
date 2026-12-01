---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler"
title: "StreamingStdOutCallbackHandler"
qualifiedName: "langchain_core.callbacks.streaming_stdout.StreamingStdOutCallbackHandler"
descriptionZh: "用于流式输出的回调处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/streaming_stdout.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于流式输出的回调处理器。

**仅适用于支持流式输出的 LLM。**

## 签名 {#signature}

```python
StreamingStdOutCallbackHandler()
```

## 继承关系 {#extends}

- [`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)

## 方法 {#methods}

- <span id="member-on_llm_start-0"></span>[`on_llm_start()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_llm_start)：LLM 开始运行时调用。
- <span id="member-on_chat_model_start-1"></span>[`on_chat_model_start()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_chat_model_start)：LLM 开始运行时调用。
- <span id="member-on_llm_new_token-2"></span>[`on_llm_new_token()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_llm_new_token)：LLM 生成新词元时调用。仅在启用流式输出时可用。
- <span id="member-on_llm_end-3"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_llm_end)：LLM 运行结束时调用。
- <span id="member-on_llm_error-4"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_llm_error)：LLM 运行出错时调用。
- <span id="member-on_chain_start-5"></span>[`on_chain_start()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_chain_start)：链开始运行时调用。
- <span id="member-on_chain_end-6"></span>[`on_chain_end()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_chain_end)：链运行结束时调用。
- <span id="member-on_chain_error-7"></span>[`on_chain_error()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_chain_error)：链运行出错时调用。
- <span id="member-on_tool_start-8"></span>[`on_tool_start()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_tool_start)：工具开始运行时调用。
- <span id="member-on_agent_action-9"></span>[`on_agent_action()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_agent_action)：智能体发出动作时调用。
- <span id="member-on_tool_end-10"></span>[`on_tool_end()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_tool_end)：工具运行结束时调用。
- <span id="member-on_tool_error-11"></span>[`on_tool_error()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_tool_error)：工具运行出错时调用。
- <span id="member-on_text-12"></span>[`on_text()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_text)：收到任意文本时调用。
- <span id="member-on_agent_finish-13"></span>[`on_agent_finish()`](https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_agent_finish)：智能体结束运行时调用。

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

- <span id="inherited-LLMManagerMixin-on_stream_event-0"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)

### `RetrieverManagerMixin`

- <span id="inherited-RetrieverManagerMixin-on_retriever_error-0"></span>[`on_retriever_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_error)
- <span id="inherited-RetrieverManagerMixin-on_retriever_end-1"></span>[`on_retriever_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RetrieverManagerMixin/on_retriever_end)

### `CallbackManagerMixin`

- <span id="inherited-CallbackManagerMixin-on_retriever_start-0"></span>[`on_retriever_start()`](https://reference.langchain.com/python/langchain-core/callbacks/base/CallbackManagerMixin/on_retriever_start)

### `RunManagerMixin`

- <span id="inherited-RunManagerMixin-on_retry-0"></span>[`on_retry()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_retry)
- <span id="inherited-RunManagerMixin-on_custom_event-1"></span>[`on_custom_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/RunManagerMixin/on_custom_event)

## 相关指南 {#related-docs}

- [Hugging Face 端点集成](https://docs.langchain.com/oss/python/integrations/llms/huggingface_endpoint)
