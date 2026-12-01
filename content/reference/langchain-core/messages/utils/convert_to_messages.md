---
source: https://reference.langchain.com/python/langchain-core/messages/utils/convert_to_messages
title: convert_to_messages
kind: function
descriptionZh: 将一组消息表示转换为消息对象列表。
qualifiedName: langchain_core.messages.utils.convert_to_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L799
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将一组消息表示转换为消息对象列表。

## 签名 {#signature}

```python
def convert_to_messages(
    messages: Iterable[MessageLikeRepresentation] | PromptValue,
) -> list[BaseMessage]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Iterable[MessageLikeRepresentation] \| PromptValue` | 是 | 要转换的消息序列。 |

## 返回值 {#returns}

`list[BaseMessage]`

消息列表，每项都是 `BaseMessage`。
