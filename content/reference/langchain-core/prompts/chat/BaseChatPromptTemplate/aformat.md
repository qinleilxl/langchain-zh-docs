---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/BaseChatPromptTemplate/aformat
title: aformat
kind: method
descriptionZh: 异步将聊天模板格式化为字符串。
qualifiedName: langchain_core.prompts.chat.BaseChatPromptTemplate.aformat
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L716
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步将聊天模板格式化为字符串。

## 签名 {#signature}

```python
async def aformat(self, **kwargs: Any) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于填入此聊天模板中各条模板消息的关键字参数。 |

## 返回值 {#returns}

`str`

格式化后的字符串。
