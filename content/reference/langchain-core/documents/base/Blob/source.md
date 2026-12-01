---
kind: "property"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/source"
title: "source"
qualifiedName: "langchain_core.documents.base.Blob.source"
descriptionZh: "已知时以字符串形式给出 Blob 的来源位置，未知时为 `None`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L137"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

已知时以字符串形式给出 Blob 的来源位置，未知时为 `None`。

如果 `Blob` 关联了路径，默认使用该路径。

如果元数据显式指定了 `'source'` 字段，则优先使用该值。

## 签名 {#signature}

```python
source: str | None
```
