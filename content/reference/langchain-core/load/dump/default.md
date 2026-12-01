---
title: "default"
kind: "function"
descriptionZh: "为待序列化对象提供 JSON 兼容的替代表示。"
qualifiedName: "langchain_core.load.dump.default"
source: "https://reference.langchain.com/python/langchain-core/load/dump/default"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/dump.py#L29"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

为待序列化对象提供 JSON 兼容的替代表示。

如果参数是 `Serializable` 实例，调用其 `to_json()`；否则返回不可序列化的占位记录。

## 签名 {#signature}

~~~python
def default(obj: Any) -> Any
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：要转换的对象。

## 返回值 {#returns}

`Any`：可用 JSON 编码的值，或 `SerializedNotImplemented` 记录。
