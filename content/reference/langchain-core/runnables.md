---
source: https://reference.langchain.com/python/langchain-core/runnables
title: runnables
kind: module
descriptionZh: 可运行组件：调用、批处理、组合与流式处理。
qualifiedName: langchain_core.runnables
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可运行组件：调用、批处理、组合与流式处理。

## 常用接口 {#classes}

- [`Runnable`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable)：可调用、批处理、流式处理并进行组合的工作单元。
- [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig)：承载 Runnable 的运行选项、追踪信息和可配置值。
- [`RunnableLambda`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda)：将 Python 可调用对象包装为 Runnable。
- [`RunnableSequence`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableSequence)：顺序执行多个 Runnable，逐步传递输出。
- [`RunnableParallel`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableParallel)：让多个 Runnable 并行处理同一个输入。

此页只列出常用接口。更多成员见[官方英文参考](https://reference.langchain.com/python/langchain-core/runnables)。
