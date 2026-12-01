---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection
title: AsyncProjection
kind: class
descriptionZh: 可异步迭代增量的对象，也可等待取得最终值。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncProjection
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L345
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可异步迭代增量的对象，也可等待取得最终值。

用 `asyncio.Event` 通知消费者状态发生变化。所有等待方（可等待对象 `__await__` 和各异步迭代器游标）共享该事件，并在被唤醒后重新检查各自的条件。等待方暂停等待之前，会先清除事件，避免已经处理过的变化信号造成空转。

仅支持单事件循环，生产者和消费者必须共享同一个事件循环。如果需要跨线程唤醒，应改回使用一组 future 并通过 `call_soon_threadsafe` 唤醒的模式。

## 签名 {#signature}

```python
AsyncProjection()
```

## 继承关系 {#extends}

- `_ProjectionBase`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self) -> None: ...
```

## 方法 {#methods}

- <span id="member-set_start-0"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/set_start)：设置在首次消费时调用的延迟启动回调。
- <span id="member-set_arequest_more-1"></span>[`set_arequest_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/set_arequest_more)：绑定供异步迭代器驱动事件源的拉取回调。
- <span id="member-push-2"></span>[`push()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/push)：追加一段增量并通知等待方。
- <span id="member-complete-3"></span>[`complete()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/complete)：设置最终值，标记为已完成，并通知等待方。
- <span id="member-fail-4"></span>[`fail()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/fail)：标记为出错并通知等待方。
