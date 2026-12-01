---
source: https://reference.langchain.com/python/langchain-core/messages/ai/add_ai_message_chunks
title: add_ai_message_chunks
kind: function
descriptionZh: 将多个 `AIMessageChunk` 合并在一起。
qualifiedName: langchain_core.messages.ai.add_ai_message_chunks
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L651
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将多个 `AIMessageChunk` 合并在一起。

## 签名 {#signature}

```python
def add_ai_message_chunks(left: AIMessageChunk, *others: AIMessageChunk) -> AIMessageChunk: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="left"></span>`left` | `AIMessageChunk` | 是 | 第一个 `AIMessageChunk`。 |
| <span id="others"></span>`*others` | `AIMessageChunk` | 否 | 其余要合并的 `AIMessageChunk`。 |

## 返回值 {#returns}

`AIMessageChunk`

合并后的 `AIMessageChunk`。
