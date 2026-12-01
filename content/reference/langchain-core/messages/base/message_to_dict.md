---
source: https://reference.langchain.com/python/langchain-core/messages/base/message_to_dict
title: message_to_dict
kind: function
descriptionZh: 将消息转换为字典。
qualifiedName: langchain_core.messages.base.message_to_dict
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L476
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将消息转换为字典。

## 签名 {#signature}

```python
def message_to_dict(message: BaseMessage) -> dict[str, Any]: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="message"></span>`message` | `BaseMessage` | 是 | 要转换的消息。 |

## 返回值 {#returns}

`dict[str, Any]`

以字典形式返回消息，`type` 键记录消息类型，`data` 键保存消息数据。
