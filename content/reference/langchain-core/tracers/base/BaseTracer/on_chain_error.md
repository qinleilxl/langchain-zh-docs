---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_chain_error"
title: "on_chain_error"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_chain_error"
descriptionZh: "处理链运行中的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L334"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理链运行中的异常。

记录传入的异常，使用此次回调提供的输入更新运行，再结束追踪。

## 签名 {#signature}

~~~python
@override
def on_chain_error(
    self,
    error: BaseException,
    *,
    inputs: dict[str, Any] | None = None,
    run_id: UUID,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="error"></span>`error: BaseException`：运行过程中发生的异常。
- <span id="inputs"></span>`inputs: dict[str, Any] | None`：运行的输入。部分回调允许在结束时补充完整输入。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
