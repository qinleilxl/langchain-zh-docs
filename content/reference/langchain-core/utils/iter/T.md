---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/utils/iter/T"
title: "T"
qualifiedName: "langchain_core.utils.iter.T"
descriptionZh: "表示同步迭代工具中元素类型的类型变量。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/iter.py#L16"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

表示同步迭代工具中元素类型的类型变量。

例如，对产生 `T` 元素的迭代器分批，会得到多个由 `T` 元素组成的列表。

## 签名 {#signature}

~~~python
T = TypeVar("T")
~~~
