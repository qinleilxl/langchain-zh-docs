---
title: "load_and_split"
kind: "method"
descriptionZh: "加载文档并将其切分为文档分块。"
qualifiedName: "langchain_core.document_loaders.base.BaseLoader.load_and_split"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/base/BaseLoader/load_and_split"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/base.py#L53"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

加载文档并将其切分为文档分块。

**请勿重写此方法。应将其视为已弃用。** 该方法先调用 `load()`，然后用文本切分器处理这些文档。

## 签名 {#signature}

~~~python
def load_and_split(
    self, text_splitter: TextSplitter | None = None
) -> list[Document]
~~~

## 参数 {#parameters}

- <span id="text_splitter"></span>`text_splitter: TextSplitter | None`（默认 `None`）：用于切分文档的 `TextSplitter`。为 `None` 时使用 `RecursiveCharacterTextSplitter`。

## 返回值 {#returns}

`list[Document]`：切分后的分块，每块仍为 `Document`。

## 异常 {#raises}

`ImportError`：未提供切分器，且未安装 `langchain-text-splitters`。
