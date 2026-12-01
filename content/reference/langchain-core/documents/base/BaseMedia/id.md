---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/documents/base/BaseMedia/id"
title: "id"
qualifiedName: "langchain_core.documents.base.BaseMedia.id"
descriptionZh: "文档的可选标识符。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L48"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文档的可选标识符。

建议使用 UUID 格式，并保证在文档集合中唯一，但类本身不强制这些要求。

## 签名 {#signature}

```python
id: str | None = Field(default=None, coerce_numbers_to_str=True)
```
