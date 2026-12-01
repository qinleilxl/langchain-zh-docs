---
source: "https://reference.langchain.com/python/langchain-text-splitters/json/RecursiveJsonSplitter/min_chunk_size"
title: "min_chunk_size"
kind: "attribute"
descriptionZh: "单个片段的大小下限；如果未显式指定，则根据 max_chunk_size 计算。"
status: "translated"
qualifiedName: "langchain_text_splitters.json.RecursiveJsonSplitter.min_chunk_size"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L47"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

单个片段的大小下限；如果未显式指定，则根据 `max_chunk_size` 计算。

## 构造时的赋值 {#signature}

~~~python
self.min_chunk_size = min_chunk_size if min_chunk_size is not None else max(max_chunk_size - 200, 50)
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/json.py#L47)
