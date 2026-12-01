---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_start"
title: "on_chain_start"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_chain_start"
descriptionZh: "为链运行启动追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L260"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为链运行启动追踪。

创建记录并保存输入及父子关系，随后触发链开始钩子。

## 签名 {#signature}

~~~python
@override
def on_chain_start(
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
) -> Run:
~~~

## 参数 {#parameters}

- <span id="serialized"></span>`serialized: dict[str, Any]`：序列化后的链信息。
- <span id="inputs"></span>`inputs: dict[str, Any]`：运行的输入。部分回调允许在结束时补充完整输入。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="tags"></span>`tags: list[str] | None`：与运行关联的标签。
- <span id="parent_run_id"></span>`parent_run_id: UUID | None`：父运行的 UUID；没有父运行时为 `None`。
- <span id="metadata"></span>`metadata: dict[str, Any] | None`：与运行关联的元数据。
- <span id="run_type"></span>`run_type: str | None`：运行的类型。
- <span id="name"></span>`name: str | None`：运行的名称。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
