---
kind: "class"
source: "https://reference.langchain.com/python/langchain-core/documents/compressor/BaseDocumentCompressor"
title: "BaseDocumentCompressor"
qualifiedName: "langchain_core.documents.compressor.BaseDocumentCompressor"
descriptionZh: "文档压缩器的基类。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/compressor.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

文档压缩器的基类。

此抽象主要用于对检索得到的文档进行后处理。

先检索与给定查询匹配的 `Document` 对象。

随后可对文档列表作进一步处理。

例如，可以用大语言模型对检索结果重新排序。

**说明**

建议使用 `RunnableLambda`，而不是继承此接口。

## 签名 {#signature}

```python
BaseDocumentCompressor()
```

## 继承关系 {#extends}

- `BaseModel`
- `ABC`

## 方法 {#methods}

- <span id="member-compress_documents-0"></span>[`compress_documents()`](https://reference.langchain.com/python/langchain-core/documents/compressor/BaseDocumentCompressor/compress_documents)：根据查询上下文压缩检索得到的文档。
- <span id="member-acompress_documents-1"></span>[`acompress_documents()`](https://reference.langchain.com/python/langchain-core/documents/compressor/BaseDocumentCompressor/acompress_documents)：根据查询上下文异步压缩检索得到的文档。
