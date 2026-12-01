---
source: https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk/init_tool_calls
title: init_tool_calls
kind: method
descriptionZh: 根据工具调用分块初始化工具调用。
qualifiedName: langchain_core.messages.ai.AIMessageChunk.init_tool_calls
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/ai.py#L508
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据工具调用分块初始化工具调用。

## 签名 {#signature}

```python
def init_tool_calls(self) -> Self: ...
```

## 返回值 {#returns}

`Self`

完成工具调用初始化后的值。

## 异常 {#raises}

- `ValueError`：工具调用分块的格式不正确。
