---
title: "serializable"
kind: "module"
descriptionZh: "定义支持 LangChain 序列化的基类与返回结构。"
qualifiedName: "langchain_core.load.serializable"
source: "https://reference.langchain.com/python/langchain-core/load/serializable"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

定义支持 LangChain 序列化的基类与返回结构。

[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)定义对象序列化的接口。构造记录、密钥引用和不可序列化的占位记录分别由 `SerializedConstructor`、`SerializedSecret` 和 `SerializedNotImplemented` 描述。

## 属性 {#properties}

- <span id="member-logger-0"></span>[`logger`](https://reference.langchain.com/python/langchain-core/load/serializable/logger)：序列化模块使用的 Python 日志记录器。

## 函数 {#functions}

- <span id="member-try_neq_default-0"></span>[`try_neq_default`](https://reference.langchain.com/python/langchain-core/load/serializable/try_neq_default)：判断模型字段值是否与默认值不同。
- <span id="member-to_json_not_implemented-1"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/to_json_not_implemented)：将不支持序列化的对象表示为占位记录。

## 类 {#classes}

- <span id="member-BaseSerialized-0"></span>[`BaseSerialized`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized)：序列化记录的基础字典类型。
- <span id="member-SerializedConstructor-1"></span>[`SerializedConstructor`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedConstructor)：保存对象构造信息的序列化记录。
- <span id="member-SerializedSecret-2"></span>[`SerializedSecret`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedSecret)：保存密钥引用的序列化记录。
- <span id="member-SerializedNotImplemented-3"></span>[`SerializedNotImplemented`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedNotImplemented)：不支持序列化的对象所用的占位记录。
- <span id="member-Serializable-4"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：LangChain 可序列化对象的基类。
