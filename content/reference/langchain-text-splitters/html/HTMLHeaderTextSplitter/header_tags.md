---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/header_tags"
title: "header_tags"
kind: "attribute"
descriptionZh: "从 headers_to_split_on 提取的 HTML 标题标签列表，保留该列表的排序。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLHeaderTextSplitter.header_tags"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L179"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

从 `headers_to_split_on` 提取的 HTML 标题标签列表，保留该列表的排序。

## 构造时的赋值 {#signature}

~~~python
self.header_tags = [tag for tag, _ in self.headers_to_split_on]
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L179)
