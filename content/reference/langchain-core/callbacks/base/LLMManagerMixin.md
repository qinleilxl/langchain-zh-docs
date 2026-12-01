---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin"
title: "LLMManagerMixin"
qualifiedName: "langchain_core.callbacks.base.LLMManagerMixin"
descriptionZh: "提供 LLM 回调的混入类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L62"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供 LLM 回调的混入类。

## 签名 {#signature}

```python
LLMManagerMixin()
```

## 方法 {#methods}

- <span id="member-on_llm_new_token-0"></span>[`on_llm_new_token()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_new_token)：生成新的输出词元时调用。
- <span id="member-on_llm_end-1"></span>[`on_llm_end()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_end)：LLM 运行结束时调用。
- <span id="member-on_llm_error-2"></span>[`on_llm_error()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_llm_error)：LLM 运行出错时调用。
- <span id="member-on_stream_event-3"></span>[`on_stream_event()`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)：每当 `stream_events(version="v3")` 产生一条协议事件时调用。
