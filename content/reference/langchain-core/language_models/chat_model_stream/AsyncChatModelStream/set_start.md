---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/set_start
title: set_start
kind: method
descriptionZh: 为此流及其投影设置延迟启动回调。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncChatModelStream.set_start
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1421
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为此流及其投影设置延迟启动回调。

## 签名 {#signature}

```python
def set_start(self, cb: Callable[[], Awaitable[None]] | None) -> None: ...
```
