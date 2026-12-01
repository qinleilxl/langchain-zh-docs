---
source: https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate/pretty_repr
title: pretty_repr
kind: method
descriptionZh: 返回便于阅读的提示表示。
qualifiedName: langchain_core.prompts.image.ImagePromptTemplate.pretty_repr
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/image.py#L165
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

返回便于阅读的提示表示。

## 签名 {#signature}

```python
def pretty_repr(self, html: bool=False) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="html"></span>`html` | `bool` | 否 | 是否返回 HTML 格式的字符串。 默认值：`False`。 |

## 返回值 {#returns}

`str`

便于阅读的提示表示。

## 异常 {#raises}

- `NotImplementedError`：当前实现没有生成可读表示。
