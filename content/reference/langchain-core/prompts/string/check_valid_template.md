---
source: https://reference.langchain.com/python/langchain-core/prompts/string/check_valid_template
title: check_valid_template
kind: function
descriptionZh: 检查模板字符串是否有效。
qualifiedName: langchain_core.prompts.string.check_valid_template
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L262
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

检查模板字符串是否有效。

## 签名 {#signature}

```python
def check_valid_template(
    template: str,
    template_format: str,
    input_variables: list[str],
) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="template_format"></span>`template_format` | `str` | 是 | 模板格式，应为 `'f-string'` 或 `'jinja2'`。 |
| <span id="input_variables"></span>`input_variables` | `list[str]` | 是 | 输入变量。 |

## 异常 {#raises}

- `ValueError`：模板格式不受支持，或模板模式无效。
