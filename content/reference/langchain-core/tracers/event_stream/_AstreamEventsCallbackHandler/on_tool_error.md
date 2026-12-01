---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_tool_error"
title: "on_tool_error"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_tool_error"
descriptionZh: "工具出错时更新追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L697"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

工具出错时更新追踪。

从活动映射移除工具运行；发出带异常、输入和工具调用 ID 的 `on_tool_error` 事件。工具调用 ID 优先取自回调参数，未提供时使用运行记录中的值。

## 签名 {#signature}

~~~python
@override
async def on_tool_error(
    self,
    error: BaseException,
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `error: BaseException`：运行过程中发生的异常。
- `run_id: UUID`：本次运行的 UUID。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `tags: list[str] | None`：与运行关联的标签。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
