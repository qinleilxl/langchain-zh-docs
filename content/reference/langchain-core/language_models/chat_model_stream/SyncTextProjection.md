---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncTextProjection
title: SyncTextProjection
kind: class
descriptionZh: 针对字符串优化的同步投影。
qualifiedName: langchain_core.language_models.chat_model_stream.SyncTextProjection
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L284
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

针对字符串优化的同步投影。

添加带类型的字符串生产者和消费者，还实现了 `__str__`、`__bool__`、`__repr__`，以便使用 `.text` 和 `.reasoning` 投影。

## 签名 {#signature}

```python
SyncTextProjection()
```

## 继承关系 {#extends}

- `SyncProjection`

## 方法 {#methods}

- <span id="member-push-0"></span>[`push()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncTextProjection/push)：追加一段文本增量。
- <span id="member-complete-1"></span>[`complete()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncTextProjection/complete)：设置累积完成的文本，并将投影标记为已完成。
- <span id="member-get-2"></span>[`get()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncTextProjection/get)：读取至结束并返回累积的完整字符串；若仍未完成，则返回空字符串。

## 继承自 `SyncProjection` {#inherited-from-SyncProjection}

- <span id="inherited-SyncProjection-set_start-0"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/set_start)：设置在首次消费时调用的延迟启动回调。
- <span id="inherited-SyncProjection-set_request_more-1"></span>[`set_request_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/set_request_more)：设置迭代器用于拉取事件源直至耗尽的回调。
