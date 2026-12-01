---
source: "https://reference.langchain.com/python/langchain-anthropic/experimental/TOOL_FORMAT"
title: "TOOL_FORMAT"
kind: "attribute"
descriptionZh: "用于格式化单个工具的名称、说明和参数的模板。"
status: "translated"
qualifiedName: "langchain_anthropic.experimental.TOOL_FORMAT"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/experimental.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

用于格式化单个工具的名称、说明和参数的模板。


## 签名 {#signature}


~~~python
TOOL_FORMAT = '<tool_description>\n<tool_name>{tool_name}</tool_name>\n<description>{tool_description}</description>\n<parameters>\n{formatted_parameters}\n</parameters>\n</tool_description>'
~~~
