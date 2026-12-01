---
kind: "constant"
source: "https://reference.langchain.com/python/langchain-core/utils/function_calling/PYTHON_TO_JSON_TYPES"
title: "PYTHON_TO_JSON_TYPES"
qualifiedName: "langchain_core.utils.function_calling.PYTHON_TO_JSON_TYPES"
descriptionZh: "将基本 Python 类型的名称映射为 JSON Schema 类型名称。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/utils/function_calling.py#L44"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

将基本 Python 类型的名称映射为 JSON Schema 类型名称。

该表目前只含四个条目：`str` 对应 `string`，`int` 对应 `integer`，`float` 对应 `number`，`bool` 对应 `boolean`。它不是完整的类型转换规则。

## 签名 {#signature}

~~~python
PYTHON_TO_JSON_TYPES = {
    "str": "string",
    "int": "integer",
    "float": "number",
    "bool": "boolean",
}
~~~
