---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/context/tracing_v2_callback_var"
title: "tracing_v2_callback_var"
qualifiedName: "langchain_core.tracers.context.tracing_v2_callback_var"
descriptionZh: "保存当前上下文中 `LangChainTracer` 的 `ContextVar`。默认值为 `None`，由 `tracing_v2_enabled()` 在代码块内设置。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py#L32"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存当前上下文中 `LangChainTracer` 的 `ContextVar`。默认值为 `None`，由 `tracing_v2_enabled()` 在代码块内设置。

## 签名 {#signature}

~~~python
tracing_v2_callback_var: ContextVar[LangChainTracer | None] = ContextVar(
    "tracing_callback_v2", default=None
)
~~~
