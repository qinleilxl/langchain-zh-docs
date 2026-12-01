---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retriever_error"
title: "on_retriever_error"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_retriever_error"
descriptionZh: "检索器出错时处理追踪。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L494"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

检索器出错时处理追踪。

在运行记录中保存错误，再结束追踪。

## 签名 {#signature}

~~~python
@override
def on_retriever_error(
    self,
    error: BaseException,
    *,
    run_id: UUID,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="error"></span>`error: BaseException`：运行过程中发生的异常。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
