---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/context/run_collector_var"
title: "run_collector_var"
qualifiedName: "langchain_core.tracers.context.run_collector_var"
descriptionZh: "保存当前上下文中的运行收集器的 `ContextVar`。默认值是 `None`。通过 `collect_runs()` 设置；作为回调配置钩子注册时不继承该处理器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py#L35"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存当前上下文中的运行收集器的 `ContextVar`。默认值是 `None`。通过 `collect_runs()` 设置；作为回调配置钩子注册时不继承该处理器。

## 签名 {#signature}

~~~python
run_collector_var: ContextVar[RunCollectorCallbackHandler | None] = ContextVar(
    "run_collector", default=None
)
~~~
