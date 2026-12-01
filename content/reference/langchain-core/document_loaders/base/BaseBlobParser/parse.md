---
title: "parse"
kind: "method"
descriptionZh: "一次性解析原始数据块并返回文档列表。"
qualifiedName: "langchain_core.document_loaders.base.BaseBlobParser.parse"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseBlobParser/parse"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L140"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

一次性解析原始数据块并返回文档列表。

这是便于交互式开发的接口，通常不应由子类重写。生产环境应优先使用 `lazy_parse()`，以便按需消费结果。

## 签名 {#signature}

~~~python
def parse(self, blob: Blob) -> list[Document]
~~~

## 参数 {#parameters}

- <span id="blob"></span>`blob: Blob`：待解析的原始数据块。

## 返回值 {#returns}

`list[Document]`：将 `lazy_parse()` 的所有结果收集成的列表。
