---
source: https://reference.langchain.com/python/langchain-core/prompts/base/BasePromptTemplate/partial
title: partial
kind: method
descriptionZh: 返回预填了部分变量的提示模板。
qualifiedName: langchain_core.prompts.base.BasePromptTemplate.partial
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/base.py#L289
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回预填了部分变量的提示模板。

## 签名 {#signature}

```python
def partial(self, **kwargs: str | Callable[[], str]) -> BasePromptTemplate[FormatOutputType]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `str \| Callable[[], str]` | 否 | 要预先填入的变量。 |

## 返回值 {#returns}

`BasePromptTemplate[FormatOutputType]`

已预先填入部分变量的提示模板。
