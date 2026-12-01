---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncProjection/set_arequest_more
title: set_arequest_more
kind: method
descriptionZh: 绑定供异步迭代器驱动事件源的拉取回调。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncProjection.set_arequest_more
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L372
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

绑定供异步迭代器驱动事件源的拉取回调。

与 `SyncProjection.set_request_more` 对应。在由调用方驱动流式传输时，消费者会在自身缓冲区为空时调用此回调，让所属的图向前推进一步。

## 签名 {#signature}

```python
def set_arequest_more(self, cb: Callable[[], Awaitable[bool]] | None) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="cb"></span>`cb` | `Callable[[], Awaitable[bool]] \| None` | 是 | 不接收参数的异步可调用对象；产生新事件时返回 `True`，事件源耗尽时返回 `False`。传入 `None` 可解除绑定。 |
