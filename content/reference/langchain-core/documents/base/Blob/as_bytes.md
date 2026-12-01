---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_bytes"
title: "as_bytes"
qualifiedName: "langchain_core.documents.base.Blob.as_bytes"
descriptionZh: "将数据读取为字节。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L176"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将数据读取为字节。

## 签名 {#signature}

```python
def as_bytes(
    self,
) -> bytes:
    ...
```

## 返回值 {#returns}

`bytes`

以字节形式返回的数据。

## 异常 {#raises}

- `ValueError`：当 Blob 无法表示为字节时抛出。
