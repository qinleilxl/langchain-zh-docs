---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableBindingBase/astream_events
title: astream_events
kind: method
descriptionZh: 合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。
qualifiedName: langchain_core.runnables.base.RunnableBindingBase.astream_events
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L6301
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

合并已绑定的关键字参数，再把 `astream_events` 调用转发给被绑定的组件。

当 `version="v3"` 时，返回一个可等待对象，等待后得到被绑定组件的带类型流对象，例如 `AsyncChatModelStream`。使用 `"v1"` 或 `"v2"` 时，返回异步迭代器，逐项生成 `StreamEvent`。

如果不重写此方法，`__getattr__` 会丢掉 `self.kwargs`，例如由 `bind_tools` 绑定的工具和 `stop` 停止序列。

## 签名 {#signature}

```python
@overload
def astream_events(self, input: Input, config: RunnableConfig | None=None, *, version: Literal['v1', 'v2']='v2', **kwargs: Any) -> AsyncIterator[StreamEvent]:
    ...

@overload
def astream_events(self, input: Input, config: RunnableConfig | None=None, *, version: Literal['v3'], **kwargs: Any) -> Awaitable[Any]:
    ...

def astream_events(self, input: Input, config: RunnableConfig | None=None, **kwargs: Any | None) -> AsyncIterator[StreamEvent] | Awaitable[Any]:
    ...
```
