---
title: "lazy_parse"
kind: "method"
descriptionZh: "将原始数据块按需解析为文档。"
qualifiedName: "langchain_core.document_loaders.base.BaseBlobParser.lazy_parse"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser/lazy_parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L127"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将原始数据块按需解析为文档。

这是抽象方法，子类必须实现。

## 签名 {#signature}

~~~python
@abstractmethod
def lazy_parse(self, blob: Blob) -> Iterator[Document]
~~~

## 参数 {#parameters}

- <span id="blob"></span>`blob: Blob`：待解析的原始数据块。

## 返回值 {#returns}

`Iterator[Document]`：逐个产出 `Document` 的生成器。
