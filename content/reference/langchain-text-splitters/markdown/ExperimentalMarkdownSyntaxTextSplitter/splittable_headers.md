---
source: "https://reference.langchain.com/python/langchain-text-splitters/markdown/ExperimentalMarkdownSyntaxTextSplitter/splittable_headers"
title: "splittable_headers"
kind: "attribute"
descriptionZh: "从 Markdown 标题标记到元数据键的映射。未配置时，使用 # 到 ###### 六级标题。"
status: "translated"
qualifiedName: "langchain_text_splitters.markdown.ExperimentalMarkdownSyntaxTextSplitter.splittable_headers"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L359"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

从 Markdown 标题标记到元数据键的映射。未配置时，使用 `#` 到 `######` 六级标题。

## 构造时的赋值 {#signature}

~~~python
self.splittable_headers = dict(headers_to_split_on)
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/markdown.py#L359)
