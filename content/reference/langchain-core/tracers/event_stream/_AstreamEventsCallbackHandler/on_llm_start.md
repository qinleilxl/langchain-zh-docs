---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/event_stream/_AstreamEventsCallbackHandler/on_llm_start"
title: "on_llm_start"
qualifiedName: "langchain_core.tracers.event_stream._AstreamEventsCallbackHandler.on_llm_start"
descriptionZh: "为非聊天文本生成模型启动追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/event_stream.py#L359"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为非聊天文本生成模型启动追踪。

记录提示列表，并将其放在 `on_llm_start` 事件的 `data.input.prompts` 中。

## 签名 {#signature}

~~~python
@override
async def on_llm_start(
    self,
    serialized: dict[str, Any],
    prompts: list[str],
    *,
    run_id: UUID,
    tags: list[str] | None = None,
    parent_run_id: UUID | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `serialized: dict[str, Any]`：序列化后的文本模型信息。
- `prompts: list[str]`：供文本模型处理的提示列表。
- `run_id: UUID`：本次运行的 UUID。
- `tags: list[str] | None`：与运行关联的标签。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `name: str | None`：运行的名称。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。
