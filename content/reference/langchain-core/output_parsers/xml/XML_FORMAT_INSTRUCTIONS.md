---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/XML_FORMAT_INSTRUCTIONS"
title: "XML_FORMAT_INSTRUCTIONS"
kind: "attribute"
descriptionZh: "用于指导大语言模型生成 XML 的输出格式模板。"
qualifiedName: "langchain_core.output_parsers.xml.XML_FORMAT_INSTRUCTIONS"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L26"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于指导大语言模型生成 XML 的输出格式模板。

## 签名 {#signature}

```python
XML_FORMAT_INSTRUCTIONS = 'The output should be formatted as a XML file.\n1. Output should conform to the tags below.\n2. If tags are not given, make them on your own.\n3. Remember to always open and close all the tags.\n\nAs an example, for the tags ["foo", "bar", "baz"]:\n1. String "<foo>\n   <bar>\n      <baz></baz>\n   </bar>\n</foo>" is a well-formatted instance of the schema.\n2. String "<foo>\n   <bar>\n   </foo>" is a badly-formatted instance.\n3. String "<foo>\n   <tag>\n   </tag>\n</foo>" is a badly-formatted instance.\n\nHere are the output tags:\n```\n{tags}\n```'
```
