---
title: "to_json_not_implemented"
kind: "function"
descriptionZh: "将不支持序列化的对象表示为占位记录。"
qualifiedName: "langchain_core.load.serializable.to_json_not_implemented"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/to_json_not_implemented"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L381"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将不支持序列化的对象表示为占位记录。

尽可能从对象取得模块名、类名或对象名作为标识，并保留 `repr(obj)`。无法取得字符串表示时，`repr` 字段为 `None`。

## 签名 {#signature}

~~~python
def to_json_not_implemented(obj: object) -> SerializedNotImplemented
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: object`：要为之生成占位记录的对象。

## 返回值 {#returns}

`SerializedNotImplemented`：不可序列化的占位记录。
