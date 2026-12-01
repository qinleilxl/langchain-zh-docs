---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_tools/JsonOutputToolsParser/first_tool_only"
title: "first_tool_only"
kind: "attribute"
descriptionZh: "是否只返回第一个工具调用。"
qualifiedName: "langchain_core.output_parsers.openai_tools.JsonOutputToolsParser.first_tool_only"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_tools.py#L154"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

是否只返回第一个工具调用。

设为 `False` 时，返回工具调用列表；如果没有检测到工具调用，则返回空列表。

设为 `True` 时，如果检测到多条工具调用，只返回第一条，其余的忽略。

如果没有检测到工具调用，则返回 `None`。

## 签名 {#signature}

```python
first_tool_only: bool = False
```
