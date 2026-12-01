---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/root_listeners"
title: "root_listeners"
qualifiedName: "langchain_core.tracers.root_listeners"
descriptionZh: "在开始、结束或出错时调用监听器的追踪器。提供同步与异步版本。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/root_listeners.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在开始、结束或出错时调用监听器的追踪器。提供同步与异步版本。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。

## 函数 {#functions}

- <span id="member-acall_func_with_variable_args-0"></span>[`acall_func_with_variable_args`](https://reference.langchain.com/python/langchain-core/runnables/config/acall_func_with_variable_args)：调用并等待可接收附加参数的异步函数。
- <span id="member-call_func_with_variable_args-1"></span>[`call_func_with_variable_args`](https://reference.langchain.com/python/langchain-core/runnables/config/call_func_with_variable_args)：调用可接收附加参数的同步函数。

## 类 {#classes}

- <span id="member-RunnableConfig-0"></span>[`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：配置 Runnable 执行的字典类型。
- <span id="member-AsyncBaseTracer-1"></span>[`AsyncBaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/AsyncBaseTracer)：用于构建和持久化运行轨迹的异步基类。
- <span id="member-BaseTracer-2"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-RootListenersTracer-3"></span>[`RootListenersTracer`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/RootListenersTracer)：在根运行开始、成功结束或出错时调用同步监听器的追踪器。
- <span id="member-AsyncRootListenersTracer-4"></span>[`AsyncRootListenersTracer`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncRootListenersTracer)：在根运行开始、成功结束或出错时调用异步监听器的追踪器。

## 类型别名 {#type-aliases}

- <span id="member-Listener-0"></span>[`Listener`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/Listener)：同步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，不返回值。
- <span id="member-AsyncListener-1"></span>[`AsyncListener`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners/AsyncListener)：异步运行监听器的类型别名。接收 `Run`，也可以同时接收 `RunnableConfig`，返回一个完成后结果为 `None` 的可等待对象。
