---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLHeaderTextSplitter/headers_to_split_on"
title: "headers_to_split_on"
kind: "attribute"
descriptionZh: "要追踪的 HTML 标题标签及相应的元数据键，按标题级别从小到大排序。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLHeaderTextSplitter.headers_to_split_on"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L175"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

要追踪的 HTML 标题标签及相应的元数据键，按标题级别从小到大排序。

## 构造时的赋值 {#signature}

~~~python
self.headers_to_split_on = sorted(headers_to_split_on, key=lambda x: int(x[0][1:]))
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L175)
