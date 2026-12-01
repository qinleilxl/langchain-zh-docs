---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers"
title: "tracers"
qualifiedName: "langchain_core.tracers"
descriptionZh: "追踪器用来记录运行的轨迹（trace）。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

追踪器用来记录运行的轨迹（trace）。

可以将运行发送到 LangSmith，在本地收集运行树、输出日志流或把事件打印到控制台。也可以在根运行的生命周期节点调用监听器，或对已完成的运行执行评估。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从指定模块导入属性的辅助函数。

## 类 {#classes}

- <span id="member-BaseTracer-0"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-EvaluatorCallbackHandler-1"></span>[`EvaluatorCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler)：在持久化运行时调用运行评估器的追踪器。
- <span id="member-LangChainTracer-2"></span>[`LangChainTracer`](https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer)：将运行记录发送到 LangSmith 的追踪器。
- <span id="member-LogStreamCallbackHandler-3"></span>[`LogStreamCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/LogStreamCallbackHandler)：将运行日志以补丁形式写入流的追踪器。
- <span id="member-RunLog-4"></span>[`RunLog`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLog)：包含运行状态的日志。
- <span id="member-RunLogPatch-5"></span>[`RunLogPatch`](https://reference.langchain.com/python/langchain-core/tracers/log_stream/RunLogPatch)：运行日志的增量补丁。
- <span id="member-ConsoleCallbackHandler-6"></span>[`ConsoleCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/stdout/ConsoleCallbackHandler)：将追踪消息打印到控制台的追踪器。

## 子模块 {#modules}

- <span id="member-langchain-0"></span>[`langchain`](https://reference.langchain.com/python/langchain-core/tracers/langchain)：将运行记录发送到 LangSmith 的追踪器实现。
- <span id="member-base-1"></span>[`base`](https://reference.langchain.com/python/langchain-core/tracers/base)：追踪器的同步和异步基类。
- <span id="member-log_stream-2"></span>[`log_stream`](https://reference.langchain.com/python/langchain-core/tracers/log_stream)：以流的形式输出运行日志的追踪器。
- <span id="member-memory_stream-3"></span>[`memory_stream`](https://reference.langchain.com/python/langchain-core/tracers/memory_stream)：在同一或不同事件循环中的协程之间传递数据的内存流。
- <span id="member-stdout-4"></span>[`stdout`](https://reference.langchain.com/python/langchain-core/tracers/stdout)：将运行相关消息输出到控制台的追踪器。也可指定函数接收日志字符串。
- <span id="member-schemas-5"></span>[`schemas`](https://reference.langchain.com/python/langchain-core/tracers/schemas)：追踪器使用的数据结构。
- <span id="member-run_collector-6"></span>[`run_collector`](https://reference.langchain.com/python/langchain-core/tracers/run_collector)：在列表中收集运行及其所有嵌套运行的追踪器。
- <span id="member-core-7"></span>[`core`](https://reference.langchain.com/python/langchain-core/tracers/core)：维护运行树和追踪状态的内部实现。
- <span id="member-event_stream-8"></span>[`event_stream`](https://reference.langchain.com/python/langchain-core/tracers/event_stream)：流式传递 Runnable 事件的追踪回调实现。
- <span id="member-evaluation-9"></span>[`evaluation`](https://reference.langchain.com/python/langchain-core/tracers/evaluation)：对已完成的运行执行评估的追踪器。
- <span id="member-root_listeners-10"></span>[`root_listeners`](https://reference.langchain.com/python/langchain-core/tracers/root_listeners)：在开始、结束或出错时调用监听器的追踪器。提供同步与异步版本。
- <span id="member-context-11"></span>[`context`](https://reference.langchain.com/python/langchain-core/tracers/context)：管理追踪器的上下文。
