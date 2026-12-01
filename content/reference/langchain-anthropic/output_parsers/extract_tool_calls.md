---
source: "https://reference.langchain.com/python/langchain-anthropic/output_parsers/extract_tool_calls"
title: "extract_tool_calls"
kind: "function"
descriptionZh: "从内容块列表中提取工具调用。"
status: "translated"
qualifiedName: "langchain_anthropic.output_parsers.extract_tool_calls"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/output_parsers.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

从内容块列表中提取工具调用。


## 签名 {#signature}


~~~python
extract_tool_calls(
    content: str | list[str | dict[str, Any]],
) -> list[ToolCall]
~~~
