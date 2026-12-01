---
source: https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate/aformat
title: aformat
kind: method
descriptionZh: 根据输入异步格式化提示。
qualifiedName: langchain_core.prompts.image.ImagePromptTemplate.aformat
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/image.py#L154
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据输入异步格式化提示。

## 签名 {#signature}

```python
async def aformat(self, **kwargs: Any) -> ImageURL: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给提示模板的任意参数。 |

## 返回值 {#returns}

`ImageURL`

格式化后的 `ImageURL` 字典，包含 `url`，另可包含 `detail`。

## 异常 {#raises}

异步调用与同步的 [`format()`](https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate/format#raises) 采用相同的验证规则。
