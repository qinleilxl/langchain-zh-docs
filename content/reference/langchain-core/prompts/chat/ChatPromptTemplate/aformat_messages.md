---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/ChatPromptTemplate/aformat_messages
title: aformat_messages
kind: method
descriptionZh: 异步将聊天模板格式化为最终消息列表。
qualifiedName: langchain_core.prompts.chat.ChatPromptTemplate.aformat_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L1203
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

异步将聊天模板格式化为最终消息列表。

## 签名 {#signature}

```python
async def aformat_messages(self, **kwargs: Any) -> list[BaseMessage]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于填入此聊天模板中各条模板消息的关键字参数。 |

## 返回值 {#returns}

`list[BaseMessage]`

格式化后的消息列表。

## 异常 {#raises}

- `ValueError`：消息项不是受支持的消息对象或提示模板。
