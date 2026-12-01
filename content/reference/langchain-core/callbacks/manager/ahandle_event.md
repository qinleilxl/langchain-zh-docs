---
kind: "function"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/ahandle_event"
title: "ahandle_event"
qualifiedName: "langchain_core.callbacks.manager.ahandle_event"
descriptionZh: "供 `AsyncCallbackManager` 使用的通用异步事件处理函数。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L440"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供 `AsyncCallbackManager` 使用的通用异步事件处理函数。

## 签名 {#signature}

```python
async def ahandle_event(
    handlers: list[BaseCallbackHandler],
    event_name: str,
    ignore_condition_name: str | None,
    *args: Any,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="handlers"></span>`handlers` | `list[BaseCallbackHandler]` | 是 | 负责处理此事件的处理器列表。 |
| <span id="event_name"></span>`event_name` | `str` | 是 | 事件名称，例如 `'on_llm_start'`。 |
| <span id="ignore_condition_name"></span>`ignore_condition_name` | `str \| None` | 是 | 处理器上的属性名。若该属性值为 `True`，则在处理此事件时跳过该处理器。 |
| <span id="args"></span>`*args` | `Any` | 否 | 传给事件处理器的位置参数。默认值：`()`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给事件处理器的关键字参数。 |
