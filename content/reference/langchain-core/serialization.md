---
title: "序列化"
kind: "module"
descriptionZh: "将 LangChain 对象编码为 JSON，以及从 JSON 还原对象的接口。"
source: "https://reference.langchain.com/python/langchain-core/serialization"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

序列化时，用 `dumpd()` 获得 Python 表示，用 `dumps()` 获得 JSON 字符串。反序列化时，根据输入是否已经解析，选择 `load()` 或 `loads()`。

**安全警告：不要反序列化不可信输入。** 必须处理不可信的聊天消息数据时，只允许需要的消息类型，并保持 `secrets_from_env=False`。参见[反序列化威胁模型](https://reference.langchain.com/python/langchain-core/load/load#threat-model)。

## 类 {#section-classes}

- [`Serializable`](https://reference.langchain.com/python/langchain-core/load/serializable/Serializable)：LangChain 可序列化对象的基类。由 `is_lc_serializable()` 决定是否允许序列化，`get_lc_namespace()` 提供类的命名空间，`lc_secrets` 和 `lc_attributes` 分别声明密钥引用及需写入的附加属性。

## 函数 {#section-functions}

- [`dumpd`](https://reference.langchain.com/python/langchain-core/load/dump/dumpd)：返回对象的 Python 序列化表示，可再编码成 JSON。
- [`dumps`](https://reference.langchain.com/python/langchain-core/load/dump/dumps)：返回对象的 JSON 字符串表示。
- [`load`](https://reference.langchain.com/python/langchain-core/load/load/load)：从已经解析的 JSON 值还原对象，如 `json.load()` 或 `orjson.loads()` 的返回值。默认允许名单涵盖 `langchain_core` 的消息、文档、提示模板等类型。
- [`loads`](https://reference.langchain.com/python/langchain-core/load/load/loads)：从 JSON 字符串还原对象，相当于 `load(json.loads(text))`。与 `load()` 一样，只允许实例化允许名单中的类。
