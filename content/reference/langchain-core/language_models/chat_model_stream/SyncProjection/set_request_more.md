---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/set_request_more
title: set_request_more
kind: method
descriptionZh: 设置迭代器用于拉取事件源直至耗尽的回调。
qualifiedName: langchain_core.language_models.chat_model_stream.SyncProjection.set_request_more
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L243
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

设置迭代器用于拉取事件源直至耗尽的回调。

## 签名 {#signature}

```python
def set_request_more(self, cb: Callable[[], bool] | None) -> None: ...
```
