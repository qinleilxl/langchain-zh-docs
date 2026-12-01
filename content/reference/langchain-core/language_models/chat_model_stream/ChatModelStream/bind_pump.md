---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/ChatModelStream/bind_pump
title: bind_pump
kind: method
descriptionZh: 为独立流绑定推进函数。
qualifiedName: langchain_core.language_models.chat_model_stream.ChatModelStream.bind_pump
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1244
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为独立流绑定推进函数。

委托给 `set_request_more`。由 `BaseChatModel.stream_events(version="v3")` 使用。

## 签名 {#signature}

```python
def bind_pump(self, pump_one: Callable[[], bool]) -> None: ...
```
