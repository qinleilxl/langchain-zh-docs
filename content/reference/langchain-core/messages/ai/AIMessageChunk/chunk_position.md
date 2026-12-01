---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk/chunk_position
title: chunk_position
kind: attribute
descriptionZh: 聚合后的 `AIMessageChunk` 所表示的可选范围。
qualifiedName: langchain_core.messages.ai.AIMessageChunk.chunk_position
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L430
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

聚合后的 `AIMessageChunk` 所表示的可选范围。

如果有一个 `chunk_position="last"` 的分块被聚合进流中，消息内容中的 `tool_call_chunks` 就会被解析为 `tool_calls`。

## 签名 {#signature}

```python
chunk_position: Literal['last'] | None = None
```
