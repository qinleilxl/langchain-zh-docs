---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chat_model_start"
title: "on_chat_model_start"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_chat_model_start"
descriptionZh: "为聊天模型运行启动追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L591"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为聊天模型运行启动追踪。

聊天模型开始时调用 `on_chat_model_start`。没有单独的 `on_chat_model_end` 回调，聊天模型与文本 LLM 的结束统一由 `on_llm_end` 和 `_on_llm_end` 处理。

此方法为异步回调。

## 签名 {#signature}

~~~python
@override
async def on_chat_model_start(
    self,
    serialized: dict[str, Any],
    messages: list[list[BaseMessage]],
    *,
    run_id: UUID,
    parent_run_id: UUID | None = None,
    tags: list[str] | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    **kwargs: Any,
) -> Any:
~~~

## 参数 {#parameters}

- `serialized: dict[str, Any]`：序列化后的聊天模型信息。
- `messages: list[list[BaseMessage]]`：按调用批次分组的输入消息。
- `run_id: UUID`：本次运行的 UUID。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `tags: list[str] | None`：与运行关联的标签。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `name: str | None`：运行的名称。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

新建的聊天模型运行记录。虽然签名标注为 `Any`，固定实现返回 `Run`。
