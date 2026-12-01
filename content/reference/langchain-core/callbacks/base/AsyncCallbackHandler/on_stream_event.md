---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_stream_event"
title: "on_stream_event"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_stream_event"
descriptionZh: "每当 `astream_events(version=\"v3\")` 产生一条协议事件时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L696"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每当 `astream_events(version="v3")` 产生一条协议事件时调用。

完整约定请见 [`LLMManagerMixin.on_stream_event`](https://reference.langchain.com/python/langchain-core/callbacks/base/LLMManagerMixin/on_stream_event)。无论提供方原生生成事件，还是经兼容层转换，每条 `MessagesData` 事件都会触发一次此回调。此方法是新增回调，不影响原有的 `on_chat_model_start`、`on_llm_end` 和 `on_llm_error`。

## 签名 {#signature}

```python
async def on_stream_event(
    self,
    event: MessagesData,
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
| <span id="event"></span>`event` | `MessagesData` | 是 | 协议事件。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 当前运行的 ID。 |
| <span id="parent_run_id"></span>`parent_run_id` | `UUID \| None` | 否 | 父级运行的 ID。默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 标签。默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
