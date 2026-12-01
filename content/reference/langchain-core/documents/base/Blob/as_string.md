---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_string"
title: "as_string"
qualifiedName: "langchain_core.documents.base.Blob.as_string"
descriptionZh: "将数据读取为字符串。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L158"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将数据读取为字符串。

## 签名 {#signature}

```python
def as_string(
    self,
) -> str:
    ...
```

## 返回值 {#returns}

`str`

以字符串形式返回的数据。

## 异常 {#raises}

- `ValueError`：当 Blob 无法表示为字符串时抛出。
