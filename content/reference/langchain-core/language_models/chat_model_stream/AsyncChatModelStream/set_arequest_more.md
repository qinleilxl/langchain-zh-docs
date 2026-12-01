---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_model_stream/AsyncChatModelStream/set_arequest_more
title: set_arequest_more
kind: method
descriptionZh: 将异步推进回调传给每个投影。
qualifiedName: langchain_core.language_models.chat_model_stream.AsyncChatModelStream.set_arequest_more
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_model_stream.py#L1400
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将异步推进回调传给每个投影。

LangGraph 的 `AsyncGraphRunStream._wire_arequest_more` 使用它，让 `stream.text`、`stream.reasoning` 等属性上的游标能在缓冲区为空时驱动共享的图推进函数。

## 签名 {#signature}

```python
def set_arequest_more(self, cb: Callable[[], Awaitable[bool]] | None) -> None: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="cb"></span>`cb` | `Callable[[], Awaitable[bool]] \| None` | 是 | 不接收参数的异步可调用对象；产生新事件时返回 `True`，事件源耗尽时返回 `False`。传入 `None` 可解除绑定。 |
