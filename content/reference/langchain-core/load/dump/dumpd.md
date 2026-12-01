---
title: "dumpd"
kind: "function"
descriptionZh: "返回对象的 Python 序列化表示。"
qualifiedName: "langchain_core.load.dump.dumpd"
source: "https://reference.langchain.com/python/langchain-core/load/dump/dumpd"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/dump.py#L105"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回对象的 Python 序列化表示。

序列化时，含有 `'lc'` 键的普通字典会自动转义，以免被误判为 LangChain 序列化记录。反序列化时会移除转义标记，恢复普通字典。

## 签名 {#signature}

~~~python
def dumpd(obj: Any) -> Any
~~~

## 参数 {#parameters}

- <span id="obj"></span>`obj: Any`：要序列化的对象。

## 返回值 {#returns}

`Any`：可用 `json.dumps()` 编码的 Python 值；序列化 LangChain 对象时通常是字典。传入列表、基本值等时，返回相应的 JSON 兼容值。
