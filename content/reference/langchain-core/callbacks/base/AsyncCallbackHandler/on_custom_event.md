---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/base/AsyncCallbackHandler/on_custom_event"
title: "on_custom_event"
qualifiedName: "langchain_core.callbacks.base.AsyncCallbackHandler.on_custom_event"
descriptionZh: "重写此方法以处理自定义事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/base.py#L980"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

重写此方法以处理自定义事件。

## 签名 {#signature}

```python
async def on_custom_event(
    self,
    name: str,
    data: Any,
    *,
    run_id: UUID,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 自定义事件的名称。 |
| <span id="data"></span>`data` | `Any` | 是 | 自定义事件携带的数据，格式与用户指定的格式一致。 |
| <span id="run_id"></span>`run_id` | `UUID` | 是 | 运行的 ID。 |
| <span id="tags"></span>`tags` | `list[str] \| None` | 否 | 与自定义事件关联的标签，包括继承的标签。默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `dict[str, Any] \| None` | 否 | 与自定义事件关联的元数据，包括继承的元数据。默认值：`None`。 |
