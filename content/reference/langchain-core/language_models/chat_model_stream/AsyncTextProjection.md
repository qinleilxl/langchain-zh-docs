---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncTextProjection
title: AsyncTextProjection
kind: class
descriptionZh: 为 `.text` 和 `.reasoning` 提供的字符串专用异步投影。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncTextProjection
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L514
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

为 `.text` 和 `.reasoning` 提供的字符串专用异步投影。

## 签名 {#signature}

```python
AsyncTextProjection()
```

## 继承关系 {#extends}

- `AsyncProjection`

## 方法 {#methods}

- <span id="member-push-0"></span>[`push()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncTextProjection/push)：追加一段文本增量并通知等待方。
- <span id="member-complete-1"></span>[`complete()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncTextProjection/complete)：设置累积完成的文本并通知等待方。

## 继承自 `AsyncProjection` {#inherited-from-AsyncProjection}

- <span id="inherited-AsyncProjection-set_start-0"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/set_start)：设置在首次消费时调用的延迟启动回调。
- <span id="inherited-AsyncProjection-set_arequest_more-1"></span>[`set_arequest_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/set_arequest_more)：绑定供异步迭代器驱动事件源的拉取回调。
- <span id="inherited-AsyncProjection-fail-2"></span>[`fail()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/fail)：标记为出错并通知等待方。
