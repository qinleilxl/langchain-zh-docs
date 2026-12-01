---
source: https://reference.langchain.com/python/langchain-core/messages/utils/messages_from_dict
title: messages_from_dict
kind: function
descriptionZh: 将一组消息字典转换为消息对象。
qualifiedName: langchain_core.messages.utils.messages_from_dict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L560
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将一组消息字典转换为消息对象。

## 签名 {#signature}

```python
def messages_from_dict(messages: Sequence[dict[str, Any]]) -> list[BaseMessage]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[dict[str, Any]]` | 是 | 要转换的消息字典序列。 |

## 返回值 {#returns}

`list[BaseMessage]`

消息列表，每项都是 `BaseMessage`。
