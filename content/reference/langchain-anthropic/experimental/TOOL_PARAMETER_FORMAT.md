---
source: "https://reference.langchain.com/python/langchain-anthropic/experimental/TOOL_PARAMETER_FORMAT"
title: "TOOL_PARAMETER_FORMAT"
kind: "attribute"
descriptionZh: "用于格式化单个工具参数的名称、类型和说明的模板。"
status: "translated"
qualifiedName: "langchain_anthropic.experimental.TOOL_PARAMETER_FORMAT"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/experimental.py#L36"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

用于格式化单个工具参数的名称、类型和说明的模板。


## 签名 {#signature}


~~~python
TOOL_PARAMETER_FORMAT = '<parameter>\n<name>{parameter_name}</name>\n<type>{parameter_type}</type>\n<description>{parameter_description}</description>\n</parameter>'
~~~
