---
title: "load"
kind: "module"
descriptionZh: "序列化和反序列化 LangChain 对象。"
qualifiedName: "langchain_core.load"
source: "https://reference.langchain.com/python/langchain-core/load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/__init__.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

序列化和反序列化 LangChain 对象。

`langchain_core.load` 提供 LangChain 序列化格式的公共入口。`dumpd()` 返回可编码为 JSON 的 Python 值，`dumps()` 返回 JSON 字符串；`load()` 接收已经解析的值，`loads()` 接收 JSON 字符串。此模块与读取文件或数据集的[文档加载器](https://reference.langchain.com/python/langchain-core/document_loaders)用途不同。

反序列化只应用于可信配置。必须处理不可信的聊天消息数据时，请按[威胁模型](https://reference.langchain.com/python/langchain-core/load/load#threat-model)限制允许的类型。

## 属性 {#properties}

- <span id="member-InitValidator-0"></span>[`InitValidator`](https://reference.langchain.com/python/langchain-core/load/load/InitValidator)：反序列化时校验构造关键字参数的回调类型。

## 函数 {#functions}

- <span id="member-import_attr-0"></span>[`import_attr`](https://reference.langchain.com/python/langchain-core/_import_utils/import_attr)：从包中的指定模块导入属性，供延迟导入使用。
- <span id="member-dumpd-1"></span>[`dumpd`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回对象的 Python 序列化表示。
- <span id="member-dumps-2"></span>[`dumps`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)：将对象序列化为 JSON 字符串。
- <span id="member-loads-3"></span>[`loads`](https://reference.langchain.com/python/langchain-core/load/load/loads)：从 JSON 字符串还原 LangChain 对象。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：LangChain 可序列化对象的基类。

## 子模块 {#modules}

- <span id="member-load-0"></span>[`load`](https://reference.langchain.com/python/langchain-core/load/load)：从 JSON 字符串或已解析的值还原 LangChain 对象。
- <span id="member-dump-1"></span>[`dump`](https://reference.langchain.com/python/langchain-core/load/dump)：将 LangChain 对象序列化为 JSON 兼容值或字符串。
- <span id="member-serializable-2"></span>[`serializable`](https://reference.langchain.com/python/langchain-core/load/serializable)：定义支持 LangChain 序列化的基类与返回结构。
- <span id="member-mapping-3"></span>[`mapping`](https://reference.langchain.com/python/langchain-core/load/mapping)：维护序列化类路径与实际导入路径之间的映射。
