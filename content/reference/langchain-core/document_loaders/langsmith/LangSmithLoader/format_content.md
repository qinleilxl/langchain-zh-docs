---
title: "format_content"
kind: "attribute"
descriptionZh: "将选出的示例输入转换为正文字符串的函数。"
qualifiedName: "langchain_core.document_loaders.langsmith.LangSmithLoader.format_content"
source: "https://reference.langchain.com/python/langchain-core/document_loaders/langsmith/LangSmithLoader/format_content"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/document_loaders/langsmith.py#L104"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将选出的示例输入转换为正文字符串的函数。

默认直接返回字符串；对其他值优先使用带缩进的 JSON 编码，编码失败时使用 `str()`。

## 签名 {#signature}

~~~python
self.format_content = format_content or _stringify
~~~
