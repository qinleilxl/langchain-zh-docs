---
title: "SerializedSecret"
kind: "class"
descriptionZh: "保存密钥引用的序列化记录。"
qualifiedName: "langchain_core.load.serializable.SerializedSecret"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/SerializedSecret"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L44"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存密钥引用的序列化记录。

`type` 固定为 `'secret'`，`id` 保存密钥标识符而非密钥值。反序列化时可从明确提供的密钥映射中解析该标识符。

## 签名 {#signature}

~~~python
class SerializedSecret(BaseSerialized):
    type: Literal["secret"]
~~~

## 基类 {#extends}

[`BaseSerialized`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized)

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedSecret/type)：标记此记录是密钥引用。

## 继承自 `BaseSerialized` {#inherited-baseserialized}

- <span id="inherited-BaseSerialized-lc-0"></span>[`lc`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/lc)：序列化格式的版本号。
- <span id="inherited-BaseSerialized-id-1"></span>[`id`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/id)：对象的唯一标识符。
- <span id="inherited-BaseSerialized-name-2"></span>[`name`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/name)：对象名称。
- <span id="inherited-BaseSerialized-graph-3"></span>[`graph`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/graph)：对象的图结构。
