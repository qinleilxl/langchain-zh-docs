---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/openai_functions/JsonOutputFunctionsParser/strict"
title: "strict"
kind: "attribute"
descriptionZh: "是否接受不符合 JSON 规范的字符串。"
qualifiedName: "langchain_core.output_parsers.openai_functions.JsonOutputFunctionsParser.strict"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/openai_functions.py#L61"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

是否接受不符合 JSON 规范的字符串。

参阅 [Python JSON 编码器与解码器文档](https://docs.python.org/3/library/json.html#encoders-and-decoders)。

当待解析的输出可能包含 Unicode 字符或换行符时，此选项很有用。

## 签名 {#signature}

```python
strict: bool = False
```
