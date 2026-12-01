---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/vectorstores/base/VST"
title: "VST"
qualifiedName: "langchain_core.vectorstores.base.VST"
descriptionZh: "绑定到 `VectorStore` 的类型变量，用于表达构造方法返回的具体向量存储类型。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/vectorstores/base.py#L41"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

绑定到 `VectorStore` 的类型变量，用于表达构造方法返回的具体向量存储类型。

## 签名 {#signature}

```python
VST = TypeVar('VST', bound='VectorStore')
```
