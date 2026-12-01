---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/streaming_stdout/StreamingStdOutCallbackHandler/on_llm_end"
title: "on_llm_end"
qualifiedName: "langchain_core.callbacks.streaming_stdout.StreamingStdOutCallbackHandler.on_llm_end"
descriptionZh: "LLM 运行结束时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/streaming_stdout.py#L62"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 运行结束时调用。

## 签名 {#signature}

```python
def on_llm_end(
    self,
    response: LLMResult,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="response"></span>`response` | `LLMResult` | 是 | LLM 的响应。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
