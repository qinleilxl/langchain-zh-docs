---
source: https://reference.langchain.com/python/langchain-core/prompts/few_shot_with_templates/FewShotPromptWithTemplates/format
title: format
kind: method
descriptionZh: 根据输入格式化提示。
qualifiedName: langchain_core.prompts.few_shot_with_templates.FewShotPromptWithTemplates.format
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/few_shot_with_templates.py#L124
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据输入格式化提示。

## 签名 {#signature}

```python
def format(self, **kwargs: Any) -> str: ...
```

## 说明 {#description}

**示例：**

```python
prompt.format(variable1="foo")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给提示模板的任意参数。 |

## 返回值 {#returns}

`str`

格式化后的字符串。
