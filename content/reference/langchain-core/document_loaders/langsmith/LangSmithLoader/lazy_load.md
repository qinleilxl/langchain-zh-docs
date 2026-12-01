---
title: "lazy_load"
kind: "method"
descriptionZh: "逐个将 LangSmith 示例转换为文档。"
qualifiedName: "langchain_core.document_loaders.langsmith.LangSmithLoader.lazy_load"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/lazy_load"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/langsmith.py#L116"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

逐个将 LangSmith 示例转换为文档。

先按加载器的筛选条件调用 LangSmith 客户端，再提取并格式化每个示例的输入。完整示例成为文档元数据，其中 ID、时间戳等字段转换为字符串（字段有值时）。

## 签名 {#signature}

~~~python
@override
def lazy_load(self) -> Iterator[Document]
~~~

## 返回值 {#returns}

`Iterator[Document]`：每个返回的示例产生一个 `Document`。

## 异常 {#raises}

`ValueError`：指定的输入键不存在，或在路径中遇到不支持按键访问的值。
