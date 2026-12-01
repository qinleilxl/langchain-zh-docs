---
source: https://reference.langchain.com/python/langchain-core/prompts/chat/MessagesPlaceholder/format_messages
title: format_messages
kind: method
descriptionZh: 使用关键字参数格式化消息。
qualifiedName: langchain_core.prompts.chat.MessagesPlaceholder.format_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/chat.py#L165
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用关键字参数格式化消息。

## 签名 {#signature}

```python
def format_messages(self, **kwargs: Any) -> list[BaseMessage]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于格式化的关键字参数。 |

## 返回值 {#returns}

`list[BaseMessage]`

`BaseMessage` 对象列表。

## 异常 {#raises}

- `KeyError`：遗漏必填的消息变量。
- `ValueError`：变量的值不是列表。

消息会转换为 `BaseMessage` 对象。若设置了 `n_messages`，只保留最后指定数量的消息。
