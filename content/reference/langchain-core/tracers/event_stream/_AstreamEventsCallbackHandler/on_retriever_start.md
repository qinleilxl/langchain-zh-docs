---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_retriever_start"
title: "on_retriever_start"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_retriever_start"
descriptionZh: "检索器开始运行时建立追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L751"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器开始运行时建立追踪。

运行记录及开始事件包含要检索的查询。

## 签名 {#signature}

~~~python
@override
async def on_retriever_start(
    self,
    serialized: dict[str, Any],
    query: str,
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `serialized: dict[str, Any]`：序列化后的检索器信息。
- `query: str`：传给检索器的查询文本。
- `run_id: UUID`：本次运行的 UUID。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `tags: list[str] | None`：与运行关联的标签。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `name: str | None`：运行的名称。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
