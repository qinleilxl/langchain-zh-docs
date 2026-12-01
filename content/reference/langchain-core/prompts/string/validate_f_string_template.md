---
source: https://reference.langchain.com/python/langchain-core/prompts/string/validate_f_string_template
title: validate_f_string_template
kind: function
descriptionZh: 验证 f-string 模板并返回其输入变量。
qualifiedName: langchain_core.prompts.string.validate_f_string_template
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L230
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

验证 f-string 模板并返回其输入变量。

## 签名 {#signature}

```python
def validate_f_string_template(template: str) -> list[str]: ...
```

## 返回值 {#returns}

以列表返回排序并去重后的变量名。

## 异常 {#raises}

- `ValueError`：变量名带有属性访问或索引符号、变量名全为数字、格式说明中含嵌套替换字段，或模板本身不符合格式语法。
