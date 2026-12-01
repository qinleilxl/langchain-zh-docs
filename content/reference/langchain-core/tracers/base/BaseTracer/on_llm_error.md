---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_llm_error"
title: "on_llm_error"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_llm_error"
descriptionZh: "处理模型运行中的异常。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L234"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

处理模型运行中的异常。

将异常信息记录到运行，结束其追踪并触发错误钩子。

## 签名 {#signature}

~~~python
def on_llm_error(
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
