---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/disable_streaming
title: disable_streaming
kind: attribute
descriptionZh: 是否禁用此模型的流式传输。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.disable_streaming
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L378
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

是否禁用此模型的流式传输。

绕过流式传输时，`stream`、`astream` 和 `astream_events` 会回退到 `invoke` 或 `ainvoke`。

- 设为 `True` 时，始终绕过流式传输。
- 设为 `'tool_calling'` 时，仅在调用模型时收到 `tools` 关键字参数才绕过流式传输。这样，LangChain 只在传入 tools 参数时自动切换到非流式的 `invoke`，其余调用仍可使用流式传输。
- 设为 `False`（默认值）时，只要可用，就使用流式传输。

此选项主要用于更换模型：既有代码可能调用了 `stream`，但用户想换用的模型没有正确实现流式传输。

## 签名 {#signature}

```python
disable_streaming: bool | Literal['tool_calling'] = False
```
