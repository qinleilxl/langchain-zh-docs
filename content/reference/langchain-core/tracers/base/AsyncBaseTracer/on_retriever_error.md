---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_retriever_error"
title: "on_retriever_error"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_retriever_error"
descriptionZh: "检索器出错时处理追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L867"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器出错时处理追踪。

在运行记录中保存错误，再结束追踪。

此方法为异步回调。

## 签名 {#signature}

~~~python
@override
async def on_retriever_error(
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

## 返回值 {#returns}

异步处理运行事件，正常结束时不提供返回值。
