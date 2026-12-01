---
kind: "module"
source: "https://reference.langchain.com/python/langchain-core/stores"
title: "stores"
qualifiedName: "langchain_core.stores"
descriptionZh: "实现统一的键值存储接口及相关辅助功能。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/stores.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

本模块提供遵循同一接口的键值存储实现与辅助功能，主要用于构建缓存。接口支持批量读取、写入和删除，也可以按前缀遍历键。

## 类型变量和别名 {#properties}

- <span id="member-K-0"></span>[`K`](https://reference.langchain.com/python/langchain-core/stores/K)：表示 BaseStore 键类型的类型变量。
- <span id="member-V-1"></span>[`V`](https://reference.langchain.com/python/langchain-core/stores/V)：表示键值存储中值类型的类型变量。
- <span id="member-ByteStore-2"></span>[`ByteStore`](https://reference.langchain.com/python/langchain-core/stores/ByteStore)：以字符串为键、以字节串为值的 BaseStore 类型别名。

## 类与异常 {#classes}

- <span id="member-LangChainException-0"></span>[`LangChainException`](https://reference.langchain.com/python/langchain-core/exceptions/LangChainException)：LangChain 通用异常基类。
- <span id="member-BaseStore-1"></span>[`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore)：提供批量读写和键遍历的键值存储抽象接口。
- <span id="member-InMemoryBaseStore-2"></span>[`InMemoryBaseStore`](https://reference.langchain.com/python/langchain-core/stores/InMemoryBaseStore)：用字典实现的内存键值存储，键为字符串，值类型可参数化。
- <span id="member-InMemoryStore-3"></span>[`InMemoryStore`](https://reference.langchain.com/python/langchain-core/stores/InMemoryStore)：可保存任意类型值的内存键值存储。
- <span id="member-InMemoryByteStore-4"></span>[`InMemoryByteStore`](https://reference.langchain.com/python/langchain-core/stores/InMemoryByteStore)：面向字节串的内存键值存储。
- <span id="member-InvalidKeyException-5"></span>[`InvalidKeyException`](https://reference.langchain.com/python/langchain-core/stores/InvalidKeyException)：键无效时使用的 LangChain 异常。

## 导入的辅助函数 {#functions}

- <span id="member-run_in_executor-0"></span>[`run_in_executor()`](https://reference.langchain.com/python/langchain-core/runnables/config/run_in_executor)：在执行器中运行同步函数。
