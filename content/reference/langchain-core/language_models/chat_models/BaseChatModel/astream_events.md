---
source: https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/astream_events
title: astream_events
kind: method
descriptionZh: 异步迭代聊天模型的流式事件。
qualifiedName: langchain_core.language_models.chat_models.BaseChatModel.astream_events
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/chat_models.py#L1424
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

这是 [`stream_events`](https://reference.langchain.com/python/langchain-core/language_models/chat_models/BaseChatModel/stream_events) 的异步版本。通过流式事件可查看模型调用的开始、进展和结束。通用事件字段见 [`Runnable.astream_events`](https://reference.langchain.com/python/langchain-core/runnables/base/Runnable/astream_events)。

## 签名 {#signature}

```python
astream_events(
    self,
    input: LanguageModelInput,
    config: RunnableConfig | None = None,
    *,
    version: Literal['v1', 'v2', 'v3'] = 'v2',
    stop: list[str] | None = None,
    **kwargs: Any,
) -> AsyncIterator[StreamEvent] | Awaitable[AsyncChatModelStream]
```

## 版本选择 {#versions}

- `'v1'` 和 `'v2'`：返回异步事件迭代器；v2 是默认版本，事件可通过 `async for` 逐条读取。
- `'v3'`：返回一个可等待对象，等待后得到 `AsyncChatModelStream`。此协议为测试版。
