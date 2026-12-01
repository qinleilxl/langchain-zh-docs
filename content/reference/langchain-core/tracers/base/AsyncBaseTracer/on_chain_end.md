---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer/on_chain_end"
title: "on_chain_end"
qualifiedName: "langchain_core.tracers.base.AsyncBaseTracer.on_chain_end"
descriptionZh: "完成链运行的追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L746"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

完成链运行的追踪。

保存输出；如果此回调提供了完整输入，也会更新输入。

此方法为异步回调。

## 签名 {#signature}

~~~python
@override
async def on_chain_end(
    self,
    outputs: dict[str, Any],
    *,
    run_id: UUID,
    inputs: dict[str, Any] | None = None,
    **kwargs: Any,
) -> None:
~~~

## 参数 {#parameters}

- `outputs: dict[str, Any]`：链运行返回的输出。
- `run_id: UUID`：本次运行的 UUID。
- `inputs: dict[str, Any] | None`：运行的输入。部分回调允许在结束时补充完整输入。
- `**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

异步处理运行事件，正常结束时不提供返回值。
