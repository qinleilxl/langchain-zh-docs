---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun/on_llm_new_token"
title: "on_llm_new_token"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManagerForLLMRun.on_llm_new_token"
descriptionZh: "LLM 生成新词元时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L814"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 生成新词元时调用。

## 签名 {#signature}

```python
async def on_llm_new_token(
    self,
    token: str | list[str | dict[str, Any]],
    *,
    chunk: GenerationChunk | ChatGenerationChunk | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="token"></span>`token` | `str \| list[str \| dict[str, Any]]` | 是 | 新生成的词元，或一组内容块。 |
| <span id="chunk"></span>`chunk` | `GenerationChunk \| ChatGenerationChunk \| None` | 否 | 生成片段。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
