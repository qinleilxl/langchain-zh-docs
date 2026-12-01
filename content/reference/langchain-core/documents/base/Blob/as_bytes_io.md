---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/base/Blob/as_bytes_io"
title: "as_bytes_io"
qualifiedName: "langchain_core.documents.base.Blob.as_bytes_io"
descriptionZh: "将数据读取为字节流。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/base.py#L194"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将数据读取为字节流。

## 签名 {#signature}

```python
def as_bytes_io(
    self,
) -> Generator[BytesIO | BufferedReader, None, None]:
    ...
```

## 异常 {#raises}

- `NotImplementedError`：当 Blob 无法表示为字节流时抛出。

## 产出值 {#yields}

以字节流形式提供的数据。
