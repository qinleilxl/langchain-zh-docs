---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncTextProjection/push
title: push
kind: method
descriptionZh: 追加一段文本增量并通知等待方。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncTextProjection.push
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L519
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

追加一段文本增量并通知等待方。

## 签名 {#signature}

```python
def push(self, delta: str) -> None: ...
```
