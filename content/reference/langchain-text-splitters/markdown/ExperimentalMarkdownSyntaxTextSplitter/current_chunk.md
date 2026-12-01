---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/current_chunk"
title: "current_chunk"
kind: "attribute"
descriptionZh: "当前正在构建的 Document 文本块；遇到切分边界时，切分器会结束并重建当前块。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.ExperimentalMarkdownSyntaxTextSplitter.current_chunk"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L355"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

当前正在构建的 `Document` 文本块；遇到切分边界时，切分器会结束并重建当前块。

## 构造时的赋值 {#signature}

~~~python
self.current_chunk = Document(page_content='')
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L355)
