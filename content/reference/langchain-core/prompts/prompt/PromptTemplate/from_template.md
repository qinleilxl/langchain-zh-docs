---
source: https://reference.langchain.com/python/langchain-core/prompts/prompt/PromptTemplate/from_template
title: from_template
kind: method
descriptionZh: 从给定模板加载提示模板。
qualifiedName: langchain_core.prompts.prompt.PromptTemplate.from_template
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/prompt.py#L256
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

从给定模板加载提示模板。

**安全提示**

优先使用 `template_format='f-string'`，而不是 `template_format='jinja2'`。请勿接收来自不可信来源的 Jinja2 模板，因为它们可能导致执行任意 Python 代码。

自 LangChain 0.0.329 起，默认使用 Jinja2 的 `SandboxedEnvironment` 渲染 Jinja2 模板。沙箱默认启用但可以关闭，只是尽力提供防护，不能保证安全。

即使有沙箱，也不建议使用来自不可信来源的 Jinja2 模板。

## 签名 {#signature}

```python
@classmethod
def from_template(
    cls,
    template: str,
    *,
    template_format: PromptTemplateFormat='f-string',
    partial_variables: dict[str, Any] | None=None,
    **kwargs: Any,
) -> PromptTemplate: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 要加载的模板。 |
| <span id="template_format"></span>`template_format` | `PromptTemplateFormat` | 否 | 模板格式：Jinja2 用 `jinja2`，Mustache 用 `mustache`，f-string 用 `f-string`。 默认值：`'f-string'`。 |
| <span id="partial_variables"></span>`partial_variables` | `dict[str, Any] \| None` | 否 | 用于预填模板变量的字典。例如，模板为 `'{variable1} {variable2}'` 而 `partial_variables` 为 `{"variable1": "foo"}` 时，最终提示为 `'foo {variable2}'`。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给提示模板的其他参数。 |

## 返回值 {#returns}

`PromptTemplate`

根据给定模板加载的提示模板。
