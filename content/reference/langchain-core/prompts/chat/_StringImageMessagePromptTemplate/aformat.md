---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/_StringImageMessagePromptTemplate/aformat
title: aformat
kind: method
descriptionZh: 异步格式化提示模板。
qualifiedName: langchain_core.prompts.chat._StringImageMessagePromptTemplate.aformat
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L620
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步格式化提示模板。

## 签名 {#signature}

```python
async def aformat(self, **kwargs: Any) -> BaseMessage: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于格式化的关键字参数。 |

## 返回值 {#returns}

`BaseMessage`

格式化后的消息。
