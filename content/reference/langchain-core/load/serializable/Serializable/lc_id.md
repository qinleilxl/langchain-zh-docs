---
title: "lc_id"
kind: "method"
descriptionZh: "返回用于序列化的类标识符。"
qualifiedName: "langchain_core.load.serializable.Serializable.lc_id"
source: "https://reference.langchain.com/python/langchain-core/load/serializable/Serializable/lc_id"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/load/serializable.py#L196"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

返回用于序列化的类标识符。

该标识符是由命名空间和类名组成的字符串列表。例如 `langchain.llms.openai.OpenAI` 对应 `["langchain", "llms", "openai", "OpenAI"]`。对于 Pydantic 泛型实例化得到的类，使用原始泛型类名。

## 签名 {#signature}

~~~python
@classmethod
def lc_id(cls) -> list[str]
~~~

## 返回值 {#returns}

`list[str]`：类路径标识符。
