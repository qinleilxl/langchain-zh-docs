---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/aiter/T"
title: "T"
qualifiedName: "langchain_core.utils.aiter.T"
descriptionZh: "表示异步迭代工具中元素类型的类型变量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/aiter.py#L31"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示异步迭代工具中元素类型的类型变量。

例如，异步迭代器产生 `T` 元素时，拆分出的各个子迭代器也产生 `T`。

## 签名 {#signature}

~~~python
T = TypeVar("T")
~~~
