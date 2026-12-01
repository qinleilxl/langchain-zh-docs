---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/evaluation"
title: "evaluation"
qualifiedName: "langchain_core.tracers.evaluation"
descriptionZh: "对已完成的运行执行评估的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/evaluation.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

对已完成的运行执行评估的追踪器。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。
- <span id="member-logger-1"></span>[`logger`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/logger)：本模块的 Python 日志记录器，记录评估失败和跳过未完成运行等信息。

## 函数 {#functions}

- <span id="member-run_copy-0"></span>[`run_copy`](https://reference.langchain.com/python/langchain-core/tracers/_compat/run_copy)：复制运行对象的兼容辅助函数。
- <span id="member-tracing_v2_enabled-1"></span>[`tracing_v2_enabled`](https://reference.langchain.com/python/langchain-core/tracers/context/tracing_v2_enabled)：在当前上下文中启用 LangChain 追踪，将运行记录发送到 LangSmith。
- <span id="member-wait_for_all_evaluators-2"></span>[`wait_for_all_evaluators`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/wait_for_all_evaluators)：等待当前所有评估追踪器的任务完成。

## 类 {#classes}

- <span id="member-BaseTracer-0"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-EvaluatorCallbackHandler-1"></span>[`EvaluatorCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/evaluation/EvaluatorCallbackHandler)：在持久化运行时调用运行评估器的追踪器。

## 子模块 {#modules}

- <span id="member-langchain_tracer-0"></span>[`langchain_tracer`](https://reference.langchain.com/python/langchain-core/tracers/langchain)：将运行记录发送到 LangSmith 的追踪器实现。
