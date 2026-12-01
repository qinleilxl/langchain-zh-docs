---
source: https://reference.langchain.com/python/langchain-core/prompts/string/get_template_variables
title: get_template_variables
kind: function
descriptionZh: 获取模板中的变量。
qualifiedName: langchain_core.prompts.string.get_template_variables
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L298
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取模板中的变量。

## 签名 {#signature}

```python
def get_template_variables(template: str, template_format: str) -> list[str]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="template_format"></span>`template_format` | `str` | 是 | 模板格式，应为 `'f-string'`、`'mustache'` 或 `'jinja2'`。 |

## 返回值 {#returns}

`list[str]`

从模板提取的变量。

## 异常 {#raises}

- `ValueError`：模板格式不受支持，或 f-string 模板中的字段无效。

返回值中的变量名按字典顺序排列。
