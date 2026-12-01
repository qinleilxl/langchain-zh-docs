---
title: "SerializedConstructor"
kind: "class"
descriptionZh: "保存对象构造信息的序列化记录。"
qualifiedName: "langchain_core.load.serializable.SerializedConstructor"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/SerializedConstructor"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L35"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

保存对象构造信息的序列化记录。

`type` 固定为 `'constructor'`。除了 `BaseSerialized` 提供的基础字段，此记录还包含重新构造对象所需的 `kwargs`。

## 签名 {#signature}

~~~python
class SerializedConstructor(BaseSerialized):
    type: Literal["constructor"]
    kwargs: dict[str, Any]
~~~

## 基类 {#extends}

[`BaseSerialized`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized)

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedConstructor/type)：标记此记录为构造记录。
- <span id="member-kwargs-1"></span>[`kwargs`](https://reference.langchain.com/python/langchain-core/load/serializable/SerializedConstructor/kwargs)：用于重新构造对象的关键字参数。

## 继承自 `BaseSerialized` {#inherited-baseserialized}

- <span id="inherited-BaseSerialized-lc-0"></span>[`lc`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/lc)：序列化格式的版本号。
- <span id="inherited-BaseSerialized-id-1"></span>[`id`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/id)：对象的唯一标识符。
- <span id="inherited-BaseSerialized-name-2"></span>[`name`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/name)：对象名称。
- <span id="inherited-BaseSerialized-graph-3"></span>[`graph`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/graph)：对象的图结构。
