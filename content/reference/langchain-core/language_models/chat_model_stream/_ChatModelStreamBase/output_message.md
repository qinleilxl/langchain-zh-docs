---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/_ChatModelStreamBase/output_message
title: output_message
kind: property
descriptionZh: 如果流已结束，返回组装后的消息；否则返回 `None`。
qualifiedName: langchain_core.language_models.chat_model_stream._ChatModelStreamBase.output_message
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L654
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

如果流已结束，返回组装后的消息；否则返回 `None`。

与会阻塞至流结束的 `ChatModelStream.output` 不同，此属性不会推动流前进、阻塞或抛出异常。流驱动程序（`stream_events(version="v3")` 及其异步版本）可在触发 `on_llm_end` 回调前用它判断流是否已产出消息。

## 签名 {#signature}

```python
output_message: AIMessage | None
```
