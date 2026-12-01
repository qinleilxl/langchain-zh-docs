---
source: https://reference.langchain.com/python/langgraph/func/entrypoint
title: entrypoint
kind: class
descriptionZh: 使用装饰器定义可持久化的 LangGraph 工作流。
qualifiedName: langgraph.func.entrypoint
version: 1.2.22
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/func/__init__.py#L262
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/LICENSE
---

使用 `entrypoint` 装饰器定义 LangGraph 工作流。

### 函数签名 {#function-signature}

被装饰的函数必须接受**一个参数**作为输入。这个输入可以是任意类型；如果需要传递**多个参数**，请用字典把它们封装起来。

### 可注入的参数 {#injectable-parameters}

被装饰的函数可以声明额外参数，它们会在运行时自动注入：

| 参数        | 说明                                                                                          |
|------------------|------------------------------------------------------------------------------------------------------|
| **`config`**     | 用于保存运行时配置值的配置对象（即 `RunnableConfig`）。 |
| **`previous`**   | 给定线程上一次执行的返回值，仅在提供检查点保存器时可用。 |
| **`runtime`**    | 包含本次运行信息的 `Runtime` 对象，其中包括上下文、存储和流写入器。 |

`entrypoint` 装饰器可以用在同步函数或异步函数上。

### 状态管理 {#state-management}

通过 **`previous`** 参数可以访问同一线程 ID 上一次调用入口函数的返回值。仅在提供检查点保存器时可用。

如果希望 **`previous`** 与函数的返回值不同，可以用 `entrypoint.final` 返回一个值，同时向检查点保存另一个值。

## 签名 {#signature}

```python
entrypoint(
    self,
    checkpointer: BaseCheckpointSaver | None = None,
    store: BaseStore | None = None,
    cache: BaseCache | None = None,
    context_schema: type[ContextT] | None = None,
    cache_policy: CachePolicy | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
)
```

## 说明 {#description}

**弃用提醒：`config_schema`**
参数 `config_schema` 自 v0.6.0 起弃用，将在 v2.0.0 中移除。请用 `context_schema` 指定本次运行的上下文结构。

**使用入口函数和任务：**

```python
import time

from langgraph.func import entrypoint, task
from langgraph.types import interrupt, Command
from langgraph.checkpoint.memory import InMemorySaver

@task
def compose_essay(topic: str) -> str:
    time.sleep(1.0)  # Simulate slow operation
    return f"An essay about {topic}"

@entrypoint(checkpointer=InMemorySaver())
def review_workflow(topic: str) -> dict:
    """Manages the workflow for generating and reviewing an essay.

    The workflow includes:
    1. Generating an essay about the given topic.
    2. Interrupting the workflow for human review of the generated essay.

    Upon resuming the workflow, compose_essay task will not be re-executed
    as its result is cached by the checkpointer.

    Args:
        topic: The subject of the essay.

    Returns:
        dict: A dictionary containing the generated essay and the human review.
    """
    essay_future = compose_essay(topic)
    essay = essay_future.result()
    human_review = interrupt({
        "question": "Please provide a review",
        "essay": essay
    })
    return {
        "essay": essay,
        "review": human_review,
    }

# Example configuration for the workflow
config = {
    "configurable": {
        "thread_id": "some_thread"
    }
}

# Topic for the essay
topic = "cats"

# Stream the workflow to generate the essay and await human review
for result in review_workflow.stream(topic, config):
    print(result)

# Example human review provided after the interrupt
human_review = "This essay is great."

# Resume the workflow with the provided human review
for result in review_workflow.stream(Command(resume=human_review), config):
    print(result)
```

**访问上一次调用的返回值：**

启用检查点保存器后，函数可以读取同一线程 ID 上一次调用的返回值。

```python
from typing import Optional

from langgraph.checkpoint.memory import MemorySaver

from langgraph.func import entrypoint

@entrypoint(checkpointer=InMemorySaver())
def my_workflow(input_data: str, previous: Optional[str] = None) -> str:
    return "world"

config = {"configurable": {"thread_id": "some_thread"}}
my_workflow.invoke("hello", config)
```

**用 `entrypoint.final` 保存另一个值：**

`entrypoint.final` 可以让函数返回一个值，同时向检查点保存另一个值。只要使用同一线程 ID，下次调用时即可通过 `previous` 参数读取保存的值。

```python
from typing import Any

from langgraph.checkpoint.memory import MemorySaver

from langgraph.func import entrypoint

@entrypoint(checkpointer=InMemorySaver())
def my_workflow(
    number: int,
    *,
    previous: Any = None,
) -> entrypoint.final[int, int]:
    previous = previous or 0
    # This will return the previous value to the caller, saving
    # 2 * number to the checkpoint, which will be used in the next invocation
    # for the `previous` parameter.
    return entrypoint.final(value=previous, save=2 * number)

config = {"configurable": {"thread_id": "some_thread"}}

my_workflow.invoke(3, config)  # 0 (previous was None)
my_workflow.invoke(1, config)  # 6 (previous was 3 * 2 from the previous invocation)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `checkpointer` | `BaseCheckpointSaver \| None` | 否 | 提供检查点保存器后，工作流可以跨多次运行持久保存状态（默认值：`None`）。 |
| `store` | `BaseStore \| None` | 否 | 通用键值存储。有些实现可通过可选的 `index` 配置支持语义搜索（默认值：`None`）。 |
| `cache` | `BaseCache \| None` | 否 | 用于缓存工作流结果的缓存对象（默认值：`None`）。 |
| `context_schema` | `type[ContextT] \| None` | 否 | 指定传给工作流的上下文对象结构（默认值：`None`）。 |
| `cache_policy` | `CachePolicy \| None` | 否 | 用于缓存工作流结果的缓存策略（默认值：`None`）。 |
| `retry_policy` | `RetryPolicy \| Sequence[RetryPolicy] \| None` | 否 | 工作流失败时采用的重试策略或策略列表（默认值：`None`）。 |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` | 否 | 工作流每次尝试的超时。数值或 `timedelta` 表示固定的实际经过时间上限，不会刷新。用 `TimeoutPolicy` 可以同时设置按实际经过时间计算的 `run_timeout` 和由进度信号刷新的 `idle_timeout`。如果长时间运行的工作不会自动产生进度信号，请在工作流内调用 `runtime.heartbeat()`。达到超时时间时抛出 `NodeTimeoutError`，再由重试策略（如果有）决定是否重试。仅异步工作流支持超时，因为同步工作流无法在同一进程内安全取消（默认值：`None`）。 |

## 继承 {#extends}

- `Generic[ContextT]`

## 构造函数 {#constructors}

```python
__init__(
    self,
    checkpointer: BaseCheckpointSaver | None = None,
    store: BaseStore | None = None,
    cache: BaseCache | None = None,
    context_schema: type[ContextT] | None = None,
    cache_policy: CachePolicy | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
    kwargs: Unpack[DeprecatedKwargs] = {},
) -> None
```

| 名称 | 类型 |
|------|------|
| `checkpointer` | `BaseCheckpointSaver \| None` |
| `store` | `BaseStore \| None` |
| `cache` | `BaseCache \| None` |
| `context_schema` | `type[ContextT] \| None` |
| `cache_policy` | `CachePolicy \| None` |
| `retry_policy` | `RetryPolicy \| Sequence[RetryPolicy] \| None` |
| `timeout` | `float \| timedelta \| TimeoutPolicy \| None` |
| `kwargs` | `Unpack[DeprecatedKwargs]` |


## 属性 {#properties}

- `checkpointer`
- `store`
- `cache`
- `cache_policy`
- `retry_policy`
- `timeout`
- `context_schema`
