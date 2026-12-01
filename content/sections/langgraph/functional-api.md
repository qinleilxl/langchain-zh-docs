---
title: "Functional API overview"
titleZh: "函数式 API 概览"
source: "https://docs.langchain.com/oss/python/langgraph/functional-api"
descriptionZh: "用入口点和任务封装其他框架编写的智能体，以便部署到 LangSmith Agent Server。本文介绍检查点、恢复规则和常见问题。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 函数式 API 概览

> 用入口点和任务封装其他框架编写的智能体，以便部署到 LangSmith Agent Server。本文介绍检查点、恢复规则和常见问题。

**函数式 API** 为普通函数加上 LangGraph 的运行时能力，包括[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)、[记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)、[人工介入](https://docs.langchain.com/oss/python/langgraph/interrupts.md)和[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)。如果已有代码或使用其他框架，又想[部署到 LangSmith](https://docs.langchain.com/langsmith/deploy-other-frameworks.md) 而无需把智能体改写成图，可使用函数式 API。构建新智能体时优先使用[图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md)。

本页介绍入口点、任务、检查点和恢复规则的概念。关于如何封装和部署，参阅[部署使用其他框架的智能体](https://docs.langchain.com/langsmith/deploy-other-frameworks.md)。

函数式 API 有两个基础组件：

* **`@entrypoint`**：将函数标记为工作流的起点，负责执行、中断和检查点管理。
* **`@task`**：标记一个独立的工作单元，例如一次 API 调用。任务返回类似 Future 的对象，可以使用 `await` 等待，或调用 `.result()` 获取结果。

## 何时使用函数式 API {#when-to-use-the-functional-api}

| 构建对象 | 使用的 API |
| - | - |
| 新的 LangGraph 智能体和工作流 | [图 API](https://docs.langchain.com/oss/python/langgraph/graph-api.md) |
| 要部署到 LangSmith Agent Server 的现有智能体，使用 Claude Agent SDK、Strands、CrewAI、AutoGen 等其他框架 | 函数式 API，见[部署使用其他框架的智能体](https://docs.langchain.com/langsmith/deploy-other-frameworks.md) |

与图 API 相比，函数式 API 使用编程语言自身的控制流，例如 `if` / `else`、循环和函数调用。数值留在入口点和任务的作用域内，不需要共享的[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)结构。任务结果保存在入口点的检查点中，而不是在每个[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#super-steps)后保存。函数式 API 没有静态的图可视化。

## 入口点 {#entrypoint}

`@entrypoint` 装饰器把函数变成工作流，并管理长时间运行的工作和[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

### 定义 {#definition}

需要持久化或人工介入时，传入[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)。在配置中为每次运行传入 `thread_id`。线程是同一次对话或工作流运行的持久标识。

**入口点**是用 `@entrypoint` 装饰的函数。

函数**必须接收一个位置参数**作为工作流的输入。如果需要传入多个值，将它们放在字典或类似的数据结构中，作为这个参数传入。

装饰函数后会得到一个工作流对象，也就是 [`Pregel`](https://reference.langchain.com/python/langgraph/pregel/#langgraph.pregel.Pregel.stream) 实例。调用 `invoke` 或 `ainvoke` 运行它。

> [tab] 同步
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint
>
> checkpointer = InMemorySaver()
>
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(name: str) -> str:
>     return f"Hello, {name}"
>
>
> config = {"configurable": {"thread_id": "1"}}
> my_workflow.invoke("Alice", config)  # "Hello, Alice"
> ```

> [tab] 异步
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint
>
> checkpointer = InMemorySaver()
>
>
> @entrypoint(checkpointer=checkpointer)
> async def my_workflow(name: str) -> str:
>     return f"Hello, {name}"
>
>
> config = {"configurable": {"thread_id": "1"}}
> asyncio.run(my_workflow.ainvoke("Alice", config))  # "Hello, Alice"
> ```

> [!WARNING]
>
> **序列化**
> 配置了检查点保存器时，入口点的**输入**和**输出**必须能序列化为 JSON。参阅[序列化](#serialization)。

### 运行与恢复 {#run-and-resume}

调用 `invoke` 或 `ainvoke` 获取最终结果。关于流式用法，参阅[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)。

从 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 恢复时，在 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 中传入恢复值。具体用法见[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

出错后，沿用同一个 `thread_id`，以 `None` 为输入恢复运行。

### 短期记忆 {#short-term-memory}

给 `entrypoint` 配置 `checkpointer` 后，同一**线程 ID** 上接连执行的调用会把状态保存在[检查点](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#checkpoints)中。

添加仅限关键字的 `previous` 参数。LangGraph 会将它设为上次在该线程中保存的值，第一次运行时为 `None`。若要为下次运行保存一个不同的值，请用 [`entrypoint.final`](https://reference.langchain.com/python/langgraph/func/entrypoint/final)。

### 可注入参数 {#injectable-parameters}

在添加[记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)或[自定义流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)之前，可以先跳过本节。

声明 `entrypoint` 时，可以请求由 LangGraph 在运行时注入以下参数：

| 参数 | 说明 |
| - | - |
| **previous** | 同一线程上一次调用的返回值，需要检查点保存器。参阅[短期记忆](#short-term-memory)。 |
| **config** | 包含运行时配置值的 [`RunnableConfig`](https://reference.langchain.com/python/langchain-core/runnables/config/RunnableConfig) 对象。 |
| **store** | 用于[长期记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)的 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 实例，也可以通过 `runtime.store` 获取。 |
| **writer** | 用于自定义流式输出的 `StreamWriter`，也可通过 `runtime.stream_writer` 获取。参阅[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)。 |
| **runtime** | 当前运行的 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime) 对象，包括上下文、存储和写入器。 |

> [!WARNING]
>
> 声明可注入参数时，使用对应的名称和类型注解。

> [accordion] 请求注入参数
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from typing import Any
>
> from langchain_core.runnables import RunnableConfig
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint
> from langgraph.runtime import Runtime
> from langgraph.store.memory import InMemoryStore
>
> checkpointer = InMemorySaver()
> store = InMemoryStore()
>
>
> @entrypoint(
>     checkpointer=checkpointer,
>     store=store,
> )
> def my_workflow(
>     some_input: dict,  # The input (for example, passed via `invoke`)
>     *,
>     previous: Any = None,  # Short-term memory from the previous invocation
>     config: RunnableConfig,  # Run-time configuration
>     runtime: Runtime,  # Context, store, and writer for the current run
> ) -> dict:
>     memory_store = runtime.store
>     writer = runtime.stream_writer
>     return {
>         "previous": previous,
>         "some_input": some_input,
>         "has_store": memory_store is not None,
>         "has_writer": writer is not None,
>         "thread_id": config["configurable"]["thread_id"],
>     }
> ```

## 任务 {#task}

**任务**是独立的工作单元，例如一次 API 调用或一个数据处理步骤。任务有两个关键特性：

* **并发执行**：调用任务就会立即启动它。入口点只有在等待结果时才会阻塞，所以互相独立的任务可以同时运行。
* **检查点**：任务结果会被保存，恢复执行时可以直接读取。参阅[持久化](https://docs.langchain.com/oss/python/langgraph/persistence.md)。

### 定义 {#definition-2}

用 `@task` 装饰器定义任务：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.func import task


@task
def slow_computation(input_value: int) -> int:
    # Long-running or side-effecting work
    return input_value * 2
```

> [!WARNING]
>
> **序列化**：任务的**输出**必须能序列化为 JSON，才能保存到检查点。

### 执行 {#execution}

只能在**入口点**、另一个**任务**或[图 API 节点](https://docs.langchain.com/oss/python/langgraph/graph-api.md#nodes)中调用**任务**。不要在工作流之外的应用代码中调用。

调用任务会立即返回一个 Future 对象。用 `.result()`（同步）或 `await`（异步）获取结果。

> [tab] 同步
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint, task
>
> checkpointer = InMemorySaver()
>
>
> @task
> def slow_computation(input_value: int) -> int:
>     return input_value * 2
>
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(some_input: int) -> int:
>     future = slow_computation(some_input)
>     return future.result()
> ```

> [tab] 异步
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint, task
>
> checkpointer = InMemorySaver()
>
>
> @task
> async def slow_computation(input_value: int) -> int:
>     return input_value * 2
>
>
> @entrypoint(checkpointer=checkpointer)
> async def my_workflow(some_input: int) -> int:
>     return await slow_computation(some_input)
> ```

### 何时使用任务 {#when-to-use-a-task}

以下情况适合使用**任务**：

* **保存检查点**：保存耗时操作的结果，这样恢复时不必重新计算。
* **人工介入**：把暂停后不应重做的工作放入任务，例如大语言模型调用。从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)恢复时会取回该结果。随机操作的处理方式见[确定性](#determinism)。
* **并行执行**：并发运行互相独立且主要耗时在 I/O 的工作。
* **可观测性**：在 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 中追踪各个独立步骤。
* **重试**：对独立的工作单元设置重试策略，参阅[容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)。

## 恢复与检查点 {#resume-and-checkpointing}

恢复时的重放依赖序列化、确定性和幂等性。

### 序列化 {#serialization}

配置了检查点保存器时，遵循两条规则：

1. `entrypoint` 的输入和输出必须能序列化为 JSON。
2. `task` 的输出必须能序列化为 JSON。

使用字典、列表、字符串、数字、布尔值等 Python 基本类型。

通过序列化，人工介入、容错和并行执行都可以恢复任务结果和中间值。配置了检查点保存器时，如果值无法序列化，就会抛出运行时错误。

### 确定性 {#determinism}

恢复**不会**从停止的那一行继续执行。执行会回到检查点边界，向前**重放**，直到再次到达暂停位置。

在函数式 API 中，重放从**入口点**的开头开始。LangGraph 从检查点保存器恢复已完成的[**任务**](#task)和[**子图**](https://docs.langchain.com/oss/python/langgraph/use-subgraphs.md)结果，无需重新计算。这让暂停前后的步骤保持一致，包括耗时较长或结果不确定的**任务**。

对于**人工介入**工作流，把产生非确定性结果的操作（例如生成随机值）以及有副作用的操作（例如写文件或调用 API）放在[**任务**](#task)内。

不同的运行可以产生不同的结果。但恢复某个**特定**线程时，应重放同一组已持久化的**任务**和**子图**结果。

建议：

* **避免重复工作**：在入口点中为每项副作用操作创建一个独立**任务**，以便恢复时直接读取输出，而不是再次执行。
* **封装非确定性操作**：把随机数、系统当前时间等在不同尝试之间会变化的值放在**任务**内部。
* **使用幂等操作**：关于局部失败和重试，参阅[幂等性](#idempotency)。

### 幂等性 {#idempotency}

幂等性是指同一个操作执行多次，效果与只执行一次相同。把 API 调用及其他写入操作放在**任务**内，确保任务重新运行时仍然安全。

恢复时，LangGraph 会直接读取已完成的**任务**结果。已经开始但尚未完成的**任务**可能重跑，因此请使用幂等键，或在写入前检查是否已有结果。

## 暂停以等待人工审阅 {#pause-for-human-review}

下面的工作流先写一篇短文，然后[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)，等待人工审阅：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import time

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.func import entrypoint, task
from langgraph.types import interrupt


@task
def write_essay(topic: str) -> str:
    """Write an essay about the given topic."""
    time.sleep(1)  # Placeholder for a long-running task.
    return f"An essay about topic: {topic}"


@entrypoint(checkpointer=InMemorySaver())
def workflow(topic: str) -> dict:
    """Write an essay and pause for review."""
    essay = write_essay(topic).result()
    is_approved = interrupt({
        # Any JSON-serializable payload. Surfaces as an Interrupt when streaming.
        "essay": essay,
        "action": "Please approve/reject the essay",
    })

    return {
        "essay": essay,
        "is_approved": is_approved,
    }
```

传入 `"cat"` 等主题调用工作流。这次运行会写好短文，然后在 `interrupt` 处暂停。暂停可以无限期持续。恢复时，从入口点的开头重放。

`write_essay` 任务的结果会直接恢复，无需重新计算。

关于流式输出、恢复和人工审阅工具调用，参阅[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)。

## 常见问题 {#common-pitfalls}

### 处理副作用 {#handling-side-effects}

把写文件、发送邮件等有副作用的操作放在任务中，恢复时就不会重复执行。

> [tab] 错误写法
>
> 文件写入放在入口点中，恢复时会执行第二次。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint
> from langgraph.types import interrupt
>
> checkpointer = InMemorySaver()
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(inputs: dict) -> int:
>     # Runs again on resume.
>     with open("output.txt", "w") as f:  # [!code highlight]
>         f.write("Side effect executed")  # [!code highlight]
>     value = interrupt("question")
>     return value
> ```

> [tab] 正确写法
>
> 有副作用的操作放在任务内，恢复时直接读取检查点中保存的结果。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint, task
> from langgraph.types import interrupt
>
> checkpointer = InMemorySaver()
>
> @task  # [!code highlight]
> def write_to_file() -> None:  # [!code highlight]
>     with open("output.txt", "w") as f:
>         f.write("Side effect executed")
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(inputs: dict) -> int:
>     write_to_file().result()
>     value = interrupt("question")
>     return value
> ```

### 非确定性控制流 {#non-deterministic-control-flow}

把读取当前时间和生成随机值放进任务，让恢复过程返回与之前一致的值。

* 在任务中：得到随机数（5）→ 中断 → 恢复 → 再次返回 5 → …
* 没有放在任务中：得到随机数（5）→ 中断 → 恢复 → 得到新的随机数（7）→ …

存在多个 [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 调用时，LangGraph **按索引**匹配恢复值和中断。若恢复过程改变了中断的顺序，恢复值就可能与错误的中断对应。参阅[确定性](#determinism)。

> [tab] 错误写法
>
> 在入口点内读取当前时间，恢复时可能走不同的分支。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint, task
> from langgraph.types import interrupt
>
> checkpointer = InMemorySaver()
>
> @task
> def slow_task(x: int) -> int:
>     return x
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(inputs: dict) -> dict:
>     t0 = inputs["t0"]
>     t1 = time.time()  # [!code highlight]
>
>     delta_t = t1 - t0
>
>     if delta_t > 1:
>         result = slow_task(1).result()
>         value = interrupt("question")
>     else:
>         result = slow_task(2).result()
>         value = interrupt("question")
>
>     return {"result": result, "value": value}
> ```

> [tab] 正确写法
>
> 在任务中读取当前时间，恢复时会得到相同的时间戳并走同一个分支。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
>
> from langgraph.checkpoint.memory import InMemorySaver
> from langgraph.func import entrypoint, task
> from langgraph.types import interrupt
>
> checkpointer = InMemorySaver()
>
> @task
> def slow_task(x: int) -> int:
>     return x
>
> @task  # [!code highlight]
> def get_time() -> float:  # [!code highlight]
>     return time.time()
>
> @entrypoint(checkpointer=checkpointer)
> def my_workflow(inputs: dict) -> dict:
>     t0 = inputs["t0"]
>     t1 = get_time().result()  # [!code highlight]
>
>     delta_t = t1 - t0
>
>     if delta_t > 1:
>         result = slow_task(1).result()
>         value = interrupt("question")
>     else:
>         result = slow_task(2).result()
>         value = interrupt("question")
>
>     return {"result": result, "value": value}
> ```

## 了解更多 {#learn-more}

* [部署使用其他框架的智能体](https://docs.langchain.com/langsmith/deploy-other-frameworks.md)
* [图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)
* [中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)
* [流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)
* [容错](https://docs.langchain.com/oss/python/langgraph/fault-tolerance.md)
* [记忆](https://docs.langchain.com/oss/python/langgraph/add-memory.md)

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/functional-api.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
