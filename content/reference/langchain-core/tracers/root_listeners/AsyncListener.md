---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncListener"
title: "AsyncListener"
qualifiedName: "langchain_core.tracers.root_listeners.AsyncListener"
descriptionZh: "异步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，返回一个完成后结果为 `None` 的可等待对象。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/root_listeners.py#L18"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，返回一个完成后结果为 `None` 的可等待对象。

## 签名 {#signature}

~~~python
AsyncListener = (
    Callable[[Run], Awaitable[None]] | Callable[[Run, RunnableConfig], Awaitable[None]]
)
~~~
