---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/compressor/BaseDocumentCompressor/acompress_documents"
title: "acompress_documents"
qualifiedName: "langchain_core.documents.compressor.BaseDocumentCompressor.acompress_documents"
descriptionZh: "根据查询上下文异步压缩检索得到的文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/compressor.py#L55"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

根据查询上下文异步压缩检索得到的文档。

## 签名 {#signature}

```python
async def acompress_documents(
    self,
    documents: Sequence[Document],
    query: str,
    callbacks: Callbacks | None = None,
) -> Sequence[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="documents"></span>`documents` | `Sequence[Document]` | 是 | 检索得到的 `Document` 对象。 |
| <span id="query"></span>`query` | `str` | 是 | 查询上下文。 |
| <span id="callbacks"></span>`callbacks` | `Callbacks \| None` | 否 | 压缩期间可运行的可选 `Callbacks`。默认值：`None`。 |

## 返回值 {#returns}

`Sequence[Document]`

压缩后的文档。
