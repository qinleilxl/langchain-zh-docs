---
source: https://reference.langchain.com/python/langchain-core/messages/content/KNOWN_BLOCK_TYPES
title: KNOWN_BLOCK_TYPES
kind: attribute
descriptionZh: 这些内容块类型可由 `langchain-core >= 1.0.0` 识别。
qualifiedName: langchain_core.messages.content.KNOWN_BLOCK_TYPES
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L884
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

这些内容块类型可由 `langchain-core >= 1.0.0` 识别。

不在此集合中的内容块类型视为提供商特有的类型。

## 签名 {#signature}

```python
KNOWN_BLOCK_TYPES = {'text', 'reasoning', 'refusal', 'tool_call', 'invalid_tool_call', 'tool_call_chunk', 'image', 'audio', 'file', 'text-plain', 'video', 'server_tool_call', 'server_tool_call_chunk', 'server_tool_result', 'non_standard'}
```
