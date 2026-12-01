---
title: "BaseSerialized"
kind: "class"
descriptionZh: "序列化记录的基础字典类型。"
qualifiedName: "langchain_core.load.serializable.BaseSerialized"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

序列化记录的基础字典类型。

`lc` 和 `id` 为必填键；`name` 和 `graph` 可以省略。它是 `TypedDict` 类型声明，运行时得到普通字典，不会自动验证字段。

## 签名 {#signature}

~~~python
class BaseSerialized(TypedDict):
    lc: int
    id: list[str]
    name: NotRequired[str]
    graph: NotRequired[dict[str, Any]]
~~~

## 基类 {#extends}

`typing.TypedDict`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

使用已声明的键构造普通字典；提供 `lc` 和 `id`，按需提供 `name` 和 `graph`。

## 属性 {#properties}

- <span id="member-lc-0"></span>[`lc`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/lc)：序列化格式的版本号。
- <span id="member-id-1"></span>[`id`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/id)：对象的唯一标识符。
- <span id="member-name-2"></span>[`name`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/name)：对象名称。
- <span id="member-graph-3"></span>[`graph`](https://reference.langchain.com/python/langchain-core/load/serializable/BaseSerialized/graph)：对象的图结构。
