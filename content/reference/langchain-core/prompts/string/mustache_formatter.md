---
source: https://reference.langchain.com/python/langchain-core/prompts/string/mustache_formatter
title: mustache_formatter
kind: function
descriptionZh: 使用 Mustache 格式化模板。
qualifiedName: langchain_core.prompts.string.mustache_formatter
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L112
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用 Mustache 格式化模板。

## 签名 {#signature}

```python
def mustache_formatter(template: str, /, **kwargs: Any) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于填充模板的变量。 |

## 返回值 {#returns}

`str`

格式化后的字符串。
