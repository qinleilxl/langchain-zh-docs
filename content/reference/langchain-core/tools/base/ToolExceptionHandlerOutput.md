---
source: https://reference.langchain.com/python/langchain-core/tools/base/ToolExceptionHandlerOutput
title: ToolExceptionHandlerOutput
kind: alias
descriptionZh: 工具错误处理器返回的字符串或消息内容块序列。
qualifiedName: langchain_core.tools.base.ToolExceptionHandlerOutput
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tools/base.py#L390
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`handle_tool_error` 可调用处理器的返回内容。

错误处理器可以返回纯文本或结构化消息内容块序列。如果原始工具调用包含 `tool_call_id`，这些内容会归一化为 `status="error"` 的 `ToolMessage` 正文。

## 签名 {#signature}

```python
ToolExceptionHandlerOutput = str | Sequence[MessageContentBlock]
```
