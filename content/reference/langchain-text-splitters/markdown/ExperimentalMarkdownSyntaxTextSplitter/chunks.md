---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/chunks"
title: "chunks"
kind: "attribute"
descriptionZh: "保存已完成的 Document 文本块。每次调用 split_text() 时清空，再用本次输入重建。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.ExperimentalMarkdownSyntaxTextSplitter.chunks"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L354"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

保存已完成的 `Document` 文本块。每次调用 `split_text()` 时清空，再用本次输入重建。

## 构造时的赋值 {#signature}

~~~python
self.chunks: list[Document] = []
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L354)
