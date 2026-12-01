---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManagerForLLMRun/on_stream_event"
title: "on_stream_event"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManagerForLLMRun.on_stream_event"
descriptionZh: "每当 `astream_events(version=\"v3\")` 产生一条协议事件时调用。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L894"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

每当 `astream_events(version="v3")` 产生一条协议事件时调用。

## 签名 {#signature}

```python
async def on_stream_event(
    self,
    event: MessagesData,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="event"></span>`event` | `MessagesData` | 是 | 协议事件。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他关键字参数。 |
