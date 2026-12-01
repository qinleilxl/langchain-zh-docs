---
title: "SerializedNotImplemented"
kind: "class"
descriptionZh: "不支持序列化的对象所用的占位记录。"
qualifiedName: "langchain_core.load.serializable.SerializedNotImplemented"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/SerializedNotImplemented"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L51"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

不支持序列化的对象所用的占位记录。

`type` 固定为 `'not_implemented'`。记录包含对象的标识和（如果可以获取）字符串表示，不含足以重建对象的构造参数。

## 签名 {#signature}

~~~python
class SerializedNotImplemented(BaseSerialized):
    type: Literal["not_implemented"]
    repr: str | None
~~~

## 基类 {#extends}

[`BaseSerialized`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized)

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedNotImplemented/type)：标记对象不支持序列化。
- <span id="member-repr-1"></span>[`repr`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedNotImplemented/repr)：原对象的字符串表示。

## 继承自 `BaseSerialized` {#inherited-baseserialized}

- <span id="inherited-BaseSerialized-lc-0"></span>[`lc`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/lc)：序列化格式的版本号。
- <span id="inherited-BaseSerialized-id-1"></span>[`id`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/id)：对象的唯一标识符。
- <span id="inherited-BaseSerialized-name-2"></span>[`name`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/name)：对象名称。
- <span id="inherited-BaseSerialized-graph-3"></span>[`graph`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/graph)：对象的图结构。
