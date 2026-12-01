---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_new_token"
title: "on_llm_new_token"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_llm_new_token"
descriptionZh: "生成新的输出词元时调用。此回调仅在启用流式输出时可用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L632"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成新的输出词元时调用。此回调仅在启用流式输出时可用。

同时适用于聊天模型和非聊天模型（旧式文本补全 LLM）。

## 签名 {#signature}

```python
async def on_llm_new_token(
    self,
    token: str | list[str | dict[str, Any]],
    *,
    chunk: GenerationChunk | ChatGenerationChunk | None = None,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="token"></span>`token` | `str \| list[str \| dict[str, Any]]` | 是 | 新生成的词元，或一组内容块。 |
| <span id="chunk"></span>`chunk` | `GenerationChunk \| ChatGenerationChunk \| None` | 否 | 新的生成片段，包含内容及其他信息。默认值：`None`。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
