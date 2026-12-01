---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_llm_error"
title: "on_llm_error"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_llm_error"
descriptionZh: "LLM 运行出错时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L674"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

LLM 运行出错时调用。

## 签名 {#signature}

```python
async def on_llm_error(
    self,
    error: BaseException,
    *,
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
| <span id="error"></span>`error` | `BaseException` | 是 | 发生的异常。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数；其中 `response`（`LLMResult`）是出错前生成的响应。 |
