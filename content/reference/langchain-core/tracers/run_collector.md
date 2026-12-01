---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/run_collector"
title: "run_collector"
qualifiedName: "langchain_core.tracers.run_collector"
descriptionZh: "在列表中收集运行及其所有嵌套运行的追踪器。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/run_collector.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

在列表中收集运行及其所有嵌套运行的追踪器。

## 属性 {#properties}

- <span id="member-Run-0"></span>[`Run`](https://reference.langchain.com/python/langchain-core/tracers/schemas/Run)：`langsmith.RunTree` 的兼容别名。

## 函数 {#functions}

- <span id="member-run_copy-0"></span>[`run_copy`](https://reference.langchain.com/python/langchain-core/tracers/_compat/run_copy)：复制运行对象的兼容辅助函数。

## 类 {#classes}

- <span id="member-BaseTracer-0"></span>[`BaseTracer`](https://reference.langchain.com/python/langchain-core/tracers/base/BaseTracer)：用于构建和持久化运行轨迹的同步基类。
- <span id="member-RunCollectorCallbackHandler-1"></span>[`RunCollectorCallbackHandler`](https://reference.langchain.com/python/langchain-core/tracers/run_collector/RunCollectorCallbackHandler)：在列表中收集运行及其所有嵌套运行的追踪器，便于检查和评估。
