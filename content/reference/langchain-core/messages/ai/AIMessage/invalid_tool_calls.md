---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessage/invalid_tool_calls
title: invalid_tool_calls
kind: attribute
descriptionZh: 与消息关联但解析失败的工具调用（若有）。
qualifiedName: langchain_core.messages.ai.AIMessage.invalid_tool_calls
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L173
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

与消息关联但解析失败的工具调用（若有）。

## 签名 {#signature}

```python
invalid_tool_calls: list[InvalidToolCall] = Field(default_factory=list)
```
