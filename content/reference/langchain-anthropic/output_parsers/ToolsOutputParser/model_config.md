---
source: "https://reference.langchain.com/python/langchain-anthropic/output_parsers/ToolsOutputParser/model_config"
title: "model_config"
kind: "attribute"
descriptionZh: "解析器的 Pydantic 配置，禁止传入未声明的字段。"
status: "translated"
qualifiedName: "langchain_anthropic.output_parsers.ToolsOutputParser.model_config"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/output_parsers.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

解析器的 Pydantic 配置，禁止传入未声明的字段。


## 签名 {#signature}


~~~python
model_config = ConfigDict(extra='forbid')
~~~
