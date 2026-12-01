---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_custom_event"
title: "on_custom_event"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_custom_event"
descriptionZh: "生成并尝试投递一个自定义流式事件。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L403"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

生成并尝试投递一个自定义流式事件。

事件名为 `on_custom_event`，传入的 `name` 和 `data` 分别保存在事件的同名字段中。是否进入流取决于筛选条件。

## 签名 {#signature}

~~~python
@override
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
~~~

## 参数 {#parameters}

- `name: str`：运行的名称。
- `data: Any`：应用派发的自定义事件数据。
- `run_id: UUID`：本次运行的 UUID。
- `tags: list[str] | None`：与运行关联的标签。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
