---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableEachBase/astream_events
title: astream_events
kind: method
descriptionZh: 尚不支持生成异步事件流；消费返回对象时会抛出异常。
qualifiedName: langchain_core.runnables.base.RunnableEachBase.astream_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L5697
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

尚不支持生成异步事件流；消费返回对象时会抛出异常。

## 签名 {#signature}

```python
def astream_events(self, input: Input, config: RunnableConfig | None=None, *, version: Literal['v1', 'v2', 'v3']='v2', **kwargs: Any | None) -> AsyncIterator[StreamEvent] | Awaitable[Any]:
    ...
```

## 异常 {#raises}

此类尚不支持 `astream_events`。使用 v1 或 v2 的迭代器时，或等待 v3 返回的可等待对象时，都会抛出 `NotImplementedError`。
