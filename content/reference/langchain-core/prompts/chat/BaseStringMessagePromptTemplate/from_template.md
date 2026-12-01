---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/BaseStringMessagePromptTemplate/from_template
title: from_template
kind: method
descriptionZh: 从字符串模板创建此类的实例。
qualifiedName: langchain_core.prompts.chat.BaseStringMessagePromptTemplate.from_template
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L236
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从字符串模板创建此类的实例。

## 签名 {#signature}

```python
@classmethod
def from_template(
    cls,
    template: str,
    template_format: PromptTemplateFormat='f-string',
    partial_variables: dict[str, Any] | None=None,
    **kwargs: Any,
) -> Self: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="template_format"></span>`template_format` | `PromptTemplateFormat` | 否 | 模板格式。 默认值：`'f-string'`。 |
| <span id="partial_variables"></span>`partial_variables` | `dict[str, Any] \| None` | 否 | 用于预填模板变量的字典。例如，模板为 `"{variable1} {variable2}"` 而 `partial_variables` 为 `{"variable1": "foo"}` 时，最终提示为 `"foo {variable2}"`。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给构造函数的关键字参数。 |

## 返回值 {#returns}

`Self`

此类的新实例。
