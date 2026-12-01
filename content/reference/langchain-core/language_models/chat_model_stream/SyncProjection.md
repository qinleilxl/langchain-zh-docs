---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection
title: SyncProjection
kind: class
descriptionZh: 可同步迭代增量的对象，以拉取方式实现背压。
qualifiedName: langchain_core.language_models.chat_model_stream.SyncProjection
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L219
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

可同步迭代增量的对象，以拉取方式实现背压。

遵循 LangGraph 的 `EventLog` 所用的 `_request_more` 约定：游标已经读到缓冲区末尾、但投影尚未完成时，会调用 `_request_more()` 向生产者拉取更多事件。

每次调用 `__iter__` 都会创建从位置 0 开始的新游标。多个迭代器均从头重放所有增量。

## 签名 {#signature}

```python
SyncProjection()
```

## 继承关系 {#extends}

- `_ProjectionBase`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(self) -> None: ...
```

## 方法 {#methods}

- <span id="member-set_start-0"></span>[`set_start()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/set_start)：设置在首次消费时调用的延迟启动回调。
- <span id="member-set_request_more-1"></span>[`set_request_more()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/set_request_more)：设置迭代器用于拉取事件源直至耗尽的回调。
- <span id="member-get-2"></span>[`get()`](https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/SyncProjection/get)：通过 `_request_more` 读取至结束并返回最终值。
