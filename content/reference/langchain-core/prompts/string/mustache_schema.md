---
source: https://reference.langchain.com/python/langchain-core/prompts/string/mustache_schema
title: mustache_schema
kind: function
descriptionZh: 提取 Mustache 模板中的变量。
qualifiedName: langchain_core.prompts.string.mustache_schema
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L158
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提取 Mustache 模板中的变量。

## 签名 {#signature}

```python
def mustache_schema(template: str) -> type[BaseModel]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |

## 返回值 {#returns}

`type[BaseModel]`

用 Pydantic 模型表示从模板提取的变量。
