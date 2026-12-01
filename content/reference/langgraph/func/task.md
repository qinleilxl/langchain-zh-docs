---
source: https://reference.langchain.com/python/langgraph/func/task
title: task
kind: function
descriptionZh: 定义可在入口函数或 StateGraph 中调用的 LangGraph 任务。
qualifiedName: langgraph.func.task
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/func/__init__.py#L132
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

使用 `task` 装饰器定义 LangGraph 任务。

**重要：异步函数要求 Python 3.11 或更高版本**
`task` 装饰器支持同步函数和异步函数。使用异步函数时，请确保 Python 版本不低于 3.11。

只有在 [`entrypoint`](https://reference.langchain.com/python/langgraph/func/entrypoint) 或 `StateGraph` 内部才能调用任务。任务的调用方式与普通函数类似，但有以下区别：

- 启用检查点保存器后，函数的输入和输出都必须可以序列化。
- 被装饰的函数只能在入口函数或 `StateGraph` 内部调用。
- 调用函数会返回一个 Future，便于并行执行任务。

## 签名 {#signature}

```python
task(
    __func_or_none__: Callable[P, Awaitable[T]] | Callable[P, T] | None = None,
    *,
    name: str | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    cache_policy: CachePolicy[Callable[P, str | bytes]] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
) -> Callable[[Callable[P, Awaitable[T]] | Callable[P, T]], _TaskFunction[P, T]] | _TaskFunction[P, T]
```

## 说明 {#description}

**同步任务：**

```python
from langgraph.func import entrypoint, task

@task
def add_one_task(a: int) -> int:
    return a + 1

@entrypoint()
def add_one(numbers: list[int]) -> list[int]:
    futures = [add_one_task(n) for n in numbers]
    results = [f.result() for f in futures]
    return results

# Call the entrypoint
add_one.invoke([1, 2, 3])  # Returns [2, 3, 4]
```

**异步任务：**

```python
import asyncio
from langgraph.func import entrypoint, task

@task
async def add_one_task(a: int) -> int:
    return a + 1

@entrypoint()
async def add_one(numbers: list[int]) -> list[int]:
    futures = [add_one_task(n) for n in numbers]
    return asyncio.gather(*futures)

# Call the entrypoint
await add_one.ainvoke([1, 2, 3])  # Returns [2, 3, 4]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `name` | `str \| None` | 否 | 可选的任务名称。若不提供，则使用函数名（默认值：`None`）。 |
| `retry_policy` | `RetryPolicy \| Sequence[RetryPolicy] \| None` | 否 | 任务失败时采用的可选重试策略或策略列表（默认值：`None`）。 |
| `cache_policy` | `CachePolicy[Callable[P, str \| bytes]] \| None` | 否 | 可选的缓存策略，用于缓存任务结果（默认值：`None`）。 |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` | 否 | 任务每次尝试的超时。数值或 `timedelta` 表示固定的实际经过时间上限，不会刷新。用 `TimeoutPolicy` 可以同时设置按实际经过时间计算的 `run_timeout` 和由进度信号刷新的 `idle_timeout`。如果长时间运行的工作不会自动产生进度信号，可在任务内调用 `runtime.heartbeat()`。达到超时时间时抛出 `NodeTimeoutError`，再由重试策略（如果有）决定是否重试。仅异步任务支持超时，因为同步任务无法在同一进程内安全取消（默认值：`None`）。 |

## 返回值 {#returns}

`Callable[[Callable[P, Awaitable[T]] | Callable[P, T]], _TaskFunction[P, T]] | _TaskFunction[P, T]`

用作装饰器时，返回一个可调用函数。
