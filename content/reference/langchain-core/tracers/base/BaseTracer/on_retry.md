---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer/on_retry"
title: "on_retry"
qualifiedName: "langchain_core.tracers.base.BaseTracer.on_retry"
descriptionZh: "重试回调触发时更新运行。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/base.py#L184"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

重试回调触发时更新运行。

将重试状态写入该次运行的事件。

## 签名 {#signature}

~~~python
@override
def on_retry(
    self,
    retry_state: RetryCallState,
    *,
    run_id: UUID,
    **kwargs: Any,
) -> Run:
~~~

## 参数 {#parameters}

- <span id="retry_state"></span>`retry_state: RetryCallState`：当前重试状态（`RetryCallState`）。
- <span id="run_id"></span>`run_id: UUID`：本次运行的 UUID。
- <span id="kwargs"></span>`**kwargs: Any`：由回调管理器传入的其他关键字参数。

## 返回值 {#returns}

由此回调创建或更新的 `Run`。
