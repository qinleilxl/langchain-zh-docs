---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/get_lc_namespace"
title: "get_lc_namespace"
qualifiedName: "langchain_core.outputs.generation.Generation.get_lc_namespace"
descriptionZh: "获取此 LangChain 类型的序列化命名空间。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/generation.py#L45"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

获取此 LangChain 类型的序列化命名空间。

序列化标识由命名空间和类名组成。

## 签名 {#signature}

~~~python
@classmethod
def get_lc_namespace(cls) -> list[str]:
~~~

## 返回值 {#returns}

`list[str]`：`["langchain", "schema", "output"]`。
