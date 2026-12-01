---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/context"
title: "context"
qualifiedName: "langchain_core.tracers.context"
descriptionZh: "管理追踪器的上下文。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/context.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

管理追踪器的上下文。

可以在一个代码块内启用 LangSmith 追踪，也可以只在本地收集运行。两个上下文管理器退出时都会恢复先前设置。

## 属性 {#properties}

- <span id="member-tracing_callback_var-0"></span>[`tracing_callback_var`](https://reference.langchain.com/python/langchain-core/tracers/context/tracing_callback_var)：为兼容旧版导入保留的占位值。固定版本中其值为 `None`，不再用于配置追踪。
- <span id="member-tracing_v2_callback_var-1"></span>[`tracing_v2_callback_var`](https://reference.langchain.com/python/langchain-core/tracers/context/tracing_v2_callback_var)：保存当前上下文中 `LangChainTracer` 的 `ContextVar`。默认值为 `None`，由 `tracing_v2_enabled()` 在代码块内设置。
- <span id="member-run_collector_var-2"></span>[`run_collector_var`](https://reference.langchain.com/python/langchain-core/tracers/context/run_collector_var)：保存当前上下文中的运行收集器的 `ContextVar`。默认值是 `None`。通过 `collect_runs()` 设置；作为回调配置钩子注册时不继承该处理器。

## 函数 {#functions}

- <span id="member-tracing_v2_enabled-0"></span>[`tracing_v2_enabled`](https://reference.langchain.com/python/langchain-core/tracers/context/tracing_v2_enabled)：在当前上下文中启用 LangChain 追踪，将运行记录发送到 LangSmith。
- <span id="member-collect_runs-1"></span>[`collect_runs`](https://reference.langchain.com/python/langchain-core/tracers/context/collect_runs)：在当前上下文中收集所有运行的轨迹。
- <span id="member-register_configure_hook-2"></span>[`register_configure_hook`](https://reference.langchain.com/python/langchain-core/tracers/context/register_configure_hook)：注册一个回调管理器的配置钩子。

## 类 {#classes}

- <span id="member-LangChainTracer-0"></span>[`LangChainTracer`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer)：将运行记录发送到 LangSmith 的追踪器。
- <span id="member-RunCollectorCallbackHandler-1"></span>[`RunCollectorCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/run_collector/RunCollectorCallbackHandler)：在列表中收集运行及其所有嵌套运行的追踪器，便于检查和评估。
- <span id="member-BaseCallbackHandler-2"></span>[`BaseCallbackHandler`](https://reference.langchain.com/python/langchain-core/callbacks/base/BaseCallbackHandler)：同步回调处理器基类。
- <span id="member-AsyncCallbackManager-3"></span>[`AsyncCallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/AsyncCallbackManager)：异步回调管理器。
- <span id="member-CallbackManager-4"></span>[`CallbackManager`](https://reference.langchain.com/python/langchain-core/callbacks/manager/CallbackManager)：同步回调管理器。

## 类型别名 {#type-aliases}

- <span id="member-Callbacks-0"></span>[`Callbacks`](https://reference.langchain.com/python/langchain-core/callbacks/base/Callbacks)：回调处理器列表、回调管理器或 `None`。
