---
source: https://reference.langchain.com/python/langchain-core/messages/utils/message_chunk_to_message
title: message_chunk_to_message
kind: function
descriptionZh: 将消息分块转换为消息。
qualifiedName: langchain_core.messages.utils.message_chunk_to_message
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/utils.py#L573
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将消息分块转换为消息。

## 签名 {#signature}

```python
def message_chunk_to_message(chunk: BaseMessage) -> BaseMessage: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="chunk"></span>`chunk` | `BaseMessage` | 是 | 要转换的消息分块。 |

## 返回值 {#returns}

`BaseMessage`

转换后的消息。
