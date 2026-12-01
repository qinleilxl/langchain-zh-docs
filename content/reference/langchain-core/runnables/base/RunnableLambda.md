---
source: https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda
title: RunnableLambda
kind: class
descriptionZh: 将 Python 可调用对象包装为 Runnable。
qualifiedName: langchain_core.runnables.base.RunnableLambda
version: 1.8.0
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/runnables/base.py#L4722
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将 Python 可调用对象包装为 `Runnable`，可用于同步或异步调用，也可参与组合及 LangChain 追踪。适合无需流式处理的操作；如果需要逐块处理输入并逐块产生输出，请用 [`RunnableGenerator`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableGenerator)。如果被包装的函数返回 `Runnable`，执行时也会调用它，或读取它的流式输出。

## 签名 {#signature}

```python
RunnableLambda(
    self,
    func: Callable[[Input], Iterator[Output]] | Callable[[Input], Runnable[Input, Output]] | Callable[[Input], Output] | Callable[[Input, RunnableConfig], Output] | Callable[[Input, CallbackManagerForChainRun], Output] | Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output] | Callable[[Input], Awaitable[Output]] | Callable[[Input], AsyncIterator[Output]] | Callable[[Input, RunnableConfig], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]],
    afunc: Callable[[Input], Awaitable[Output]] | Callable[[Input], AsyncIterator[Output]] | Callable[[Input, RunnableConfig], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]] | None = None,
    name: str | None = None,
)
```

## 参数 {#parameters}

| 参数 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `func` | `Callable[[Input], Iterator[Output]] \| Callable[[Input], Runnable[Input, Output]] \| Callable[[Input], Output] \| Callable[[Input, RunnableConfig], Output] \| Callable[[Input, CallbackManagerForChainRun], Output] \| Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output] \| Callable[[Input], Awaitable[Output]] \| Callable[[Input], AsyncIterator[Output]] \| Callable[[Input, RunnableConfig], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]]` | 是 | 同步或异步的可调用对象。 |
| `afunc` | `Callable[[Input], Awaitable[Output]] \| Callable[[Input], AsyncIterator[Output]] \| Callable[[Input, RunnableConfig], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]] \| None` | 否 | 可选的异步可调用对象，接收输入并产生输出。 默认： `None`。 |
| `name` | `str \| None` | 否 | `Runnable` 的名称。 默认： `None`。 |

## 继承关系 {#extends}

- `Runnable[Input, Output]`

## 构造器 {#constructors}

```python
__init__(
    self,
    func: Callable[[Input], Iterator[Output]] | Callable[[Input], Runnable[Input, Output]] | Callable[[Input], Output] | Callable[[Input, RunnableConfig], Output] | Callable[[Input, CallbackManagerForChainRun], Output] | Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output] | Callable[[Input], Awaitable[Output]] | Callable[[Input], AsyncIterator[Output]] | Callable[[Input, RunnableConfig], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]],
    afunc: Callable[[Input], Awaitable[Output]] | Callable[[Input], AsyncIterator[Output]] | Callable[[Input, RunnableConfig], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] | Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]] | None = None,
    name: str | None = None,
) -> None
```

| 名称 | 类型 |
| --- | --- |
| `func` | `Callable[[Input], Iterator[Output]] \| Callable[[Input], Runnable[Input, Output]] \| Callable[[Input], Output] \| Callable[[Input, RunnableConfig], Output] \| Callable[[Input, CallbackManagerForChainRun], Output] \| Callable[[Input, CallbackManagerForChainRun, RunnableConfig], Output] \| Callable[[Input], Awaitable[Output]] \| Callable[[Input], AsyncIterator[Output]] \| Callable[[Input, RunnableConfig], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]]` |
| `afunc` | `Callable[[Input], Awaitable[Output]] \| Callable[[Input], AsyncIterator[Output]] \| Callable[[Input, RunnableConfig], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun], Awaitable[Output]] \| Callable[[Input, AsyncCallbackManagerForChainRun, RunnableConfig], Awaitable[Output]] \| None` |
| `name` | `str \| None` |

## 属性 {#properties}

- `afunc`
- `func`
- `name`
- `InputType`
- `OutputType`
- `deps`
- `config_specs`

## 方法 {#methods}

- [`get_input_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/get_input_schema)
- [`get_output_schema()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/get_output_schema)
- [`get_graph()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/get_graph)
- [`invoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/invoke)
- [`ainvoke()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/ainvoke)
- [`transform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/transform)
- [`stream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/stream)
- [`atransform()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/atransform)
- [`astream()`](https://reference.langchain.com/python/langchain-core/runnables/base/RunnableLambda/astream)
