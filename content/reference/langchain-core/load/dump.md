---
title: "dump"
kind: "module"
descriptionZh: "将 LangChain 对象序列化为 JSON 兼容值或字符串。"
qualifiedName: "langchain_core.load.dump"
source: "https://reference.langchain.com/python/langchain-core/load/dump"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/dump.py"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将 LangChain 对象序列化为 JSON 兼容值或字符串。

[`dumps()`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)将 `Serializable` 对象序列化为 JSON 字符串；[`dumpd()`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)直接返回可用 `json.dumps()` 编码的 Python 值。

## 转义 {#escaping}

在序列化过程中，如果普通字典含有 `'lc'` 键，会用 `{"__lc_escaped__": {...original...}}` 包装。这样可以防止将用户数据误识别为可实例化的对象记录。反序列化时会移除此标记，将数据还原为普通字典。

只有由 `Serializable.to_json()` 生成的记录才会作为 LangChain 序列化对象写出；其余容易与格式混淆的普通字典均会转义。这一机制不意味着可以反序列化来源不明的输入。

## 函数 {#functions}

- <span id="member-to_json_not_implemented-0"></span>[`to_json_not_implemented`](https://reference.langchain.com/python/langchain-core/load/serializable/to_json_not_implemented)：将不支持序列化的对象表示为占位记录。
- <span id="member-default-1"></span>[`default`](https://reference.langchain.com/python/langchain-core/load/dump/default)：为待序列化对象提供 JSON 兼容的替代表示。
- <span id="member-dumps-2"></span>[`dumps`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)：将对象序列化为 JSON 字符串。
- <span id="member-dumpd-3"></span>[`dumpd`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回对象的 Python 序列化表示。

## 类 {#classes}

- <span id="member-Serializable-0"></span>[`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：LangChain 可序列化对象的基类。
- <span id="member-AIMessage-1"></span>[`AIMessage`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage)：表示聊天模型返回的消息。
- <span id="member-ChatGeneration-2"></span>[`ChatGeneration`](https://reference.langchain.com/python/langchain-core/outputs/chat_generation/ChatGeneration)：包含一条生成消息的聊天模型输出。
