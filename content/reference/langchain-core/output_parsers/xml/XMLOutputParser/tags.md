---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/XMLOutputParser/tags"
title: "tags"
kind: "attribute"
descriptionZh: "用于告知大语言模型预期 XML 标签的列表。"
qualifiedName: "langchain_core.output_parsers.xml.XMLOutputParser.tags"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L158"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于告知大语言模型预期 XML 标签的列表。

效果取决于大语言模型的实现，模型不一定能完全遵守这些要求。

例如，设 `tags=["foo", "bar", "baz"]`：

    1. 符合要求的 XML 示例：`'<foo> <bar> <baz></baz> </bar> </foo>'`

    2. 不符合要求的 XML 示例（缺少 `bar` 的结束标签）：`'<foo> <bar> </foo>'`

    3. 不符合要求的 XML 示例（包含意外的 `tag` 元素）：`'<foo> <tag> </tag> </foo>'`

## 签名 {#signature}

```python
tags: list[str] | None = None
```
