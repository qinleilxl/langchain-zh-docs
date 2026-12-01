---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/is_lc_serializable"
title: "is_lc_serializable"
qualifiedName: "langchain_core.outputs.generation.Generation.is_lc_serializable"
descriptionZh: "声明此类型可由 LangChain 序列化。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/generation.py#L40"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

声明此类型可由 LangChain 序列化。

此方法覆盖 `Serializable` 的默认行为。

## 签名 {#signature}

~~~python
@classmethod
def is_lc_serializable(cls) -> bool:
~~~

## 返回值 {#returns}

`bool`：返回 `True`。
