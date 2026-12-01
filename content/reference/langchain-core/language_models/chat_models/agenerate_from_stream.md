---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/agenerate_from_stream
title: agenerate_from_stream
kind: function
descriptionZh: 根据流异步生成结果。
qualifiedName: langchain_core.language_models.chat_models.agenerate_from_stream
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L288
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据流异步生成结果。

## 签名 {#signature}

```python
async def agenerate_from_stream(stream: AsyncIterator[ChatGenerationChunk]) -> ChatResult: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="stream"></span>`stream` | `AsyncIterator[ChatGenerationChunk]` | 是 | `ChatGenerationChunk` 的异步迭代器。 |

## 返回值 {#returns}

`ChatResult`

聊天结果。
