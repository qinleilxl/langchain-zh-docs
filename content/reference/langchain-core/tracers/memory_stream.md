---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/tracers/memory_stream"
title: "memory_stream"
qualifiedName: "langchain_core.tracers.memory_stream"
descriptionZh: "供两个协程通信的内存流。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/memory_stream.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

供两个协程通信的内存流。

写入端与读取端既可位于同一事件循环，也可位于不同的事件循环；使用不同事件循环时，两端位于不同线程。适用于同步代码与异步代码混用的场景。

## 属性 {#properties}

- <span id="member-T-0"></span>[`T`](https://reference.langchain.com/python/langchain-core/tracers/memory_stream/T)：指定内存流发送和接收的数据类型的泛型类型变量。
