---
source: https://reference.langchain.com/python/langchain-core/messages/content/ToolContentBlock
title: ToolContentBlock
kind: alias
descriptionZh: 各种工具内容块的联合，包括工具调用、调用分块和服务端工具结果。
qualifiedName: langchain_core.messages.content.ToolContentBlock
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L868
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

各种工具内容块的联合，包括工具调用、调用分块和服务端工具结果。

## 签名 {#signature}

```python
ToolContentBlock = ToolCall | ToolCallChunk | ServerToolCall | ServerToolCallChunk | ServerToolResult
```
