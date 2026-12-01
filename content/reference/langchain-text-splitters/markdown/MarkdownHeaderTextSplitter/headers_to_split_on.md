---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/MarkdownHeaderTextSplitter/headers_to_split_on"
title: "headers_to_split_on"
kind: "attribute"
descriptionZh: "需要识别的标题标记及其元数据键，按标题标记的长度降序排列。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.MarkdownHeaderTextSplitter.headers_to_split_on"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L49"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

需要识别的标题标记及其元数据键，按标题标记的长度降序排列。

## 构造时的赋值 {#signature}

~~~python
self.headers_to_split_on = sorted(headers_to_split_on, key=lambda split: len(split[0]), reverse=True)
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L49)
