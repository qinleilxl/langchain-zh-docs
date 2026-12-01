---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/bind
title: bind
kind: method
descriptionZh: 将关键字参数绑定到此聊天模型，返回带有类型信息的 `_ChatModelBinding`。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.bind
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L2397
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将关键字参数绑定到此聊天模型，返回带有类型信息的 `_ChatModelBinding`。

重写了 `Runnable.bind`，让绑定后的结果保留聊天模型特有的 `stream_events` 和 `astream_events` 重载。否则，`model.bind(...).stream_events(version="v3")` 会被推断为 `Iterator[Any]`，`await model.bind(...).astream_events(version="v3")` 会被推断为 `Any`，调用方就不得不使用 `cast`。

## 签名 {#signature}

```python
def bind(self, **kwargs: Any) -> _ChatModelBinding: ...
```
