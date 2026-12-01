---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager/on_custom_event"
title: "on_custom_event"
qualifiedName: "langchain_core.callbacks.manager.AsyncCallbackManager.on_custom_event"
descriptionZh: "向处理器异步分发自定义事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/callbacks/manager.py#L2106"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

向处理器异步分发自定义事件。

LangChain 内部代码不应使用此事件。它专供库的使用者分发符合自身应用需求的自定义事件。

## 签名 {#signature}

```python
async def on_custom_event(
    self,
    name: str,
    data: Any,
    run_id: UUID | None = None,
    **kwargs: Any,
) -> None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="name"></span>`name` | `str` | 是 | 自定义事件的名称。 |
| <span id="data"></span>`data` | `Any` | 是 | 自定义事件的数据。 |
| <span id="run_id"></span>`run_id` | `UUID \| None` | 否 | 运行的 ID。默认值：`None`。 |

## 异常 {#raises}

- `ValueError`：传入额外的关键字参数时抛出。
