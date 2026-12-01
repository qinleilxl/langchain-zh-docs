---
kind: "alias"
source: "https://reference.langchain.com/python/langchain-core/tracers/root_listeners/Listener"
title: "Listener"
qualifiedName: "langchain_core.tracers.root_listeners.Listener"
descriptionZh: "同步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，不返回值。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/root_listeners.py#L17"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

同步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，不返回值。

## 签名 {#signature}

~~~python
Listener = Callable[[Run], None] | Callable[[Run, RunnableConfig], None]
~~~
