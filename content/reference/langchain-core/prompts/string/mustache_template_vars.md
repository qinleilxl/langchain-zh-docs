---
source: https://reference.langchain.com/python/langchain-core/prompts/string/mustache_template_vars
title: mustache_template_vars
kind: function
descriptionZh: 提取 Mustache 模板中的顶层变量。
qualifiedName: langchain_core.prompts.string.mustache_template_vars
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L125
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

提取 Mustache 模板中的顶层变量。

对于 `{{person.name}}` 等嵌套变量，只返回顶层键（`person`）。

## 签名 {#signature}

```python
def mustache_template_vars(template: str) -> set[str]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |

## 返回值 {#returns}

`set[str]`

从模板提取的顶层变量。
