---
source: "https://reference.langchain.com/python/langchain-text-splitters/html/HTMLSectionSplitter/xslt_path"
title: "xslt_path"
kind: "attribute"
descriptionZh: "XSLT 样式表的路径，构造时设为随包附带的 xsl/converting_to_header.xslt。"
status: "translated"
qualifiedName: "langchain_text_splitters.html.HTMLSectionSplitter.xslt_path"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L393"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

XSLT 样式表的路径，构造时设为随包附带的 `xsl/converting_to_header.xslt`。

## 构造时的赋值 {#signature}

~~~python
self.xslt_path = (pathlib.Path(__file__).parent / 'xsl/converting_to_header.xslt').absolute()
~~~

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/html.py#L393)
