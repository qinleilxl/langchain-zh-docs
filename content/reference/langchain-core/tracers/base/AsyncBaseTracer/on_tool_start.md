---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_tool_start"
title: "on_tool_start"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_tool_start"
descriptionZh: "为工具运行启动追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L780"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为工具运行启动追踪。

用序列化后的工具定义及输入创建运行记录。

此方法为异步回调。

## 签名 {#signature}

~~~python
@override
async def on_tool_start(
    self,
    serialized: dict[str, Any],
    input_str: str,
    *,
    run_id: UUID,
    tags: list[str] | None = None,
    parent_run_id: UUID | None = None,
    metadata: dict[str, Any] | None = None,
    name: str | None = None,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `serialized: dict[str, Any]`：序列化后的工具信息。
- `input_str: str`：传入工具的字符串输入。
- `run_id: UUID`：本次运行的 UUID。
- `tags: list[str] | None`：与运行关联的标签。
- `parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- `metadata: dict[str, Any] | None`：与运行关联的元数据。
- `name: str | None`：运行的名称。
- `inputs: dict[str, Any] | None`：运行的输入。部分回调允许在结束时补充完整输入。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

异步处理运行事件，正常结束时不提供返回值。
