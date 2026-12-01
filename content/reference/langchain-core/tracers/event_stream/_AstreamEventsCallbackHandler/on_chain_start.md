---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_chain_start"
title: "on_chain_start"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_chain_start"
descriptionZh: "为链运行启动追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L549"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为链运行启动追踪。

保存运行和父运行的信息并按实际运行类型发送开始事件。流式输入可能要到结束回调才完整可用。

## 签名 {#signature}

~~~python
async def on_chain_start(
    self,
    serialized: dict[str, Any],
    inputs: dict[str, Any],
    *,
    run_id: UUID,
    tags: list[str] | None = None,
    parent_run_id: UUID | None = None,
    metadata: dict[str, Any] | None = None,
    run_type: str | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `serialized: dict[str, Any]`：序列化后的链信息。
- `inputs: dict[str, Any]`：运行的输入。部分回调允许在结束时补充完整输入。
- `run_id: UUID`：本次运行的 UUID。
- `tags: list[str] | None`：与运行关联的标签。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `run_type: str | None`：运行的类型。
- `name: str | None`：运行的名称。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
