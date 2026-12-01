---
source: https://reference.langchain.com/python/langchain-core/messages/base/messages_to_dict
title: messages_to_dict
kind: function
descriptionZh: 将消息序列转换为字典列表。
qualifiedName: langchain_core.messages.base.messages_to_dict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L490
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将消息序列转换为字典列表。

## 签名 {#signature}

```python
def messages_to_dict(messages: Sequence[BaseMessage]) -> list[dict[str, Any]]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `Sequence[BaseMessage]` | 是 | 要转换的消息序列，每项都是 `BaseMessage`。 |

## 返回值 {#returns}

`list[dict[str, Any]]`

由消息字典组成的列表。
