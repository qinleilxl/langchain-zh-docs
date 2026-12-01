---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/documents/transformers/BaseDocumentTransformer/atransform_documents"
title: "atransform_documents"
qualifiedName: "langchain_core.documents.transformers.BaseDocumentTransformer.atransform_documents"
descriptionZh: "异步转换一组文档。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/documents/transformers.py#L66"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步转换一组文档。

## 签名 {#signature}

```python
async def atransform_documents(
    self,
    documents: Sequence[Document],
    **kwargs: Any,
) -> Sequence[Document]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="documents"></span>`documents` | `Sequence[Document]` | 是 | 要转换的 `Document` 对象序列。 |

## 返回值 {#returns}

`Sequence[Document]`

转换后的 `Document` 对象序列。
