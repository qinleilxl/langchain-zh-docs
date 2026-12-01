---
title: "Fault tolerance"
titleZh: "容错"
source: "https://docs.langchain.com/oss/python/langgraph/fault-tolerance"
descriptionZh: "为 LangGraph 节点配置超时、重试、错误处理器和恢复策略。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 容错

> 为 LangGraph 节点配置超时、重试、错误处理器和恢复策略。

外部 API 响应过慢、临时网络错误或未处理的异常都可能使节点失败。LangGraph 提供三种可以组合的应对机制：

* [**重试**](#retries)：根据异常类型和退避配置，自动重新执行失败的尝试。
* [**超时**](#timeouts)：限制单次尝试的运行时长。
* [**错误处理**](#error-handling)：用尽重试机会后，运行恢复函数。

使用 [**`set_node_defaults`**](#graph-defaults) 一次性为全部节点配置这些机制，无需在每次调用 `add_node` 时重复设置。

这些机制按固定顺序生效。节点尝试抛出异常时，包括超时导致的 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)，先由重试策略判断是否重试。只有用尽重试机会后，才运行错误处理器。

如果要在超级步边界安全地停止运行，并在稍后恢复，见[平滑关闭](#graceful-shutdown)。

> [!NOTE]
>
> 节点级超时和错误处理器需要 `langgraph>=1.2`。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init:{'theme':'base','themeVariables':{'lineColor':'#40668D','primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD'}}}%%
flowchart LR
    start([Attempt starts]) --> exec[Run node]
    exec -->|"success"| done([Continue graph])
    exec -->|"any exception<br/>including NodeTimeoutError"| retry{retry_policy<br/>matches?}
    retry -->|"yes, attempts left"| exec
    retry -->|"exhausted or absent"| handler{error_handler?}
    handler -->|"yes"| run_handler["Invoke handler<br/>with NodeError"]
    run_handler --> route([Update state +<br/>Command goto])
    handler -->|"no"| bubble([Exception<br/>bubbles up])

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef alert fill:#F8E8E6,stroke:#B27D75,stroke-width:2px,color:#634643
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class exec,run_handler process
    class retry,handler decision
    class bubble alert
    class done,route,start output
```

## 重试 {#retries}

重试策略根据异常类型和退避配置，自动重新执行已经失败的节点尝试。

将 `retry_policy=` 传给 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node)：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy

builder.add_node(
    "call_api",
    call_api,
    retry_policy=RetryPolicy(max_attempts=3),
)
```

### 默认行为 {#default-behavior}

默认情况下，`retry_on` 使用 `default_retry_on`。除了下列异常及其子类，遇到**任何**其他异常都会重试：

* `ValueError`
* `TypeError`
* `ArithmeticError`
* `ImportError`
* `LookupError`
* `NameError`
* `SyntaxError`
* `RuntimeError`
* `ReferenceError`
* `StopIteration`
* `StopAsyncIteration`
* `OSError`

对于 `requests` 和 `httpx` 等常见 HTTP 库抛出的异常，只有 5xx 状态码才触发重试。[`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError) 默认允许重试。

### 参数 {#parameters}

| 参数 | 类型 | 默认值 | 说明 |
| - | - | - | - |
| `max_attempts` | `int` | `3` | 最大尝试次数，包括首次尝试。 |
| `initial_interval` | `float` | `0.5` | 首次重试前等待的秒数。 |
| `backoff_factor` | `float` | `2.0` | 每次重试后乘到间隔上的系数。 |
| `max_interval` | `float` | `128.0` | 重试间隔的最大秒数。 |
| `jitter` | `bool` | `True` | 为间隔添加随机抖动。 |
| `retry_on` | `type[Exception] \| Sequence[type[Exception]] \| Callable[[Exception], bool]` | `default_retry_on` | 遇到哪些异常时重试，也可传入对可重试异常返回 `True` 的可调用对象。 |

### 自定义重试逻辑 {#custom-retry-logic}

为 `retry_on` 传入可调用对象或异常类型。导入 `default_retry_on`，可以在默认行为的基础上扩展：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy, default_retry_on

def custom_retry_on(exc: BaseException) -> bool:
    if isinstance(exc, MyCustomError):
        return False
    return default_retry_on(exc)

builder.add_node(
    "call_api",
    call_api,
    retry_policy=RetryPolicy(max_attempts=3, retry_on=custom_retry_on),
)
```

### 查看重试状态 {#inspect-retry-state}

在节点内使用执行信息查看当前尝试序号。这有助于在主要调用持续失败时切换到备用方案：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.runtime import Runtime
from langgraph.types import RetryPolicy
from typing_extensions import TypedDict

class State(TypedDict):
    result: str

def my_node(state: State, runtime: Runtime) -> State:
    if runtime.execution_info.node_attempt > 1:  # [!code highlight]
        return {"result": call_fallback_api()}
    return {"result": call_primary_api()}

builder = StateGraph(State)
builder.add_node("my_node", my_node, retry_policy=RetryPolicy(max_attempts=3))
builder.add_edge(START, "my_node")
builder.add_edge("my_node", END)
```

`execution_info` 提供以下字段：

| 属性 | 类型 | 说明 |
| - | - | - |
| `node_attempt` | `int` | 当前尝试序号，从 1 开始。首次尝试为 `1`，第一次重试为 `2`，依次类推。 |
| `node_first_attempt_time` | `float \| None` | 首次尝试启动时的 Unix 时间戳，重试时保持不变。 |
| `thread_id` | `str \| None` | 当前执行的线程 ID。没有检查点保存器时为 `None`。 |
| `run_id` | `str \| None` | 当前执行的运行 ID。配置未提供时为 `None`。 |
| `checkpoint_id` | `str` | 当前执行的检查点 ID。 |
| `task_id` | `str` | 当前执行的任务 ID。 |

即使没有重试策略，也可以使用 `execution_info`。此时 `node_attempt` 默认为 `1`。

## 重试边界与幂等性 {#retry-boundaries-and-idempotency}

[重试](#retries)会从头重新运行整个节点函数。因此节点执行遵循**至少一次**语义：命中策略时，LangGraph 会再次调用节点。这不能保证外部副作用恰好发生一次。

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
attempt 1:  node starts -> call payment API -> payment succeeds -> process crashes
attempt 2:  node starts -> call payment API -> payment succeeds again
```

[检查点](https://docs.langchain.com/oss/python/langgraph/checkpointers.md)在[超级步](https://docs.langchain.com/oss/python/langgraph/graph-api.md#graphs)边界写入，不会在函数执行到一半时写入。失败尝试中的图写入会被丢弃。节点内部造成的付款、发信、外部写入等副作用不在此边界内。应用代码必须保证这些操作具有幂等性。

从[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)或崩溃中恢复后，也会按相同的模式重新执行。参阅[重新执行与幂等性](https://docs.langchain.com/oss/python/langgraph/graph-api.md#re-execution-and-idempotency)。如果希望为节点内部的工作保存检查点，以便恢复时跳过已完成单元，请将各单元封装成[任务](https://docs.langchain.com/oss/python/langgraph/graph-api.md#using-tasks-in-nodes)。

对于使用 PostgreSQL 的 Agent Server，副本正常关闭时，尚未结束的运行可以在步骤边界重新入队；有检查点的线程可以由另一个 worker 继续执行。这项恢复能力要求 LangGraph 1.2.15 或更高版本。进程崩溃则走另一条恢复路径：后台任务检测超时的 worker 心跳，再把运行放回队列。两种机制都不会替应用去重已经发出的外部请求。详见 [LangSmith Cloud 更新日志](https://docs.langchain.com/langsmith/changelog#november-16-23-2026)和 [Agent Server 的弹性说明](https://docs.langchain.com/langsmith/scalability-and-resilience#resilience)。

### 用幂等键保护副作用操作 {#protect-side-effects-with-an-idempotency-key}

执行有副作用的操作时，发送稳定的幂等键，让服务商可以对重试去重。幂等键必须在该操作执行**之前**持久化。不要在同一个节点里才生成这个键，并依赖节点返回值保存它：

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
attempt 1:  node starts -> generate key K1 -> charge succeeds -> process dies before returning
attempt 2:  node starts -> state has no key -> generate key K2 -> charge runs again
```

节点并未返回，所以 `K1` 从未保存到检查点。重试从最后提交的状态开始，会生成不同的键。请**从已持久化的状态推导幂等键**，或者在有副作用的操作前，先完成一个单独的步骤来持久化它：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def charge_customer(state: State) -> dict:
    # Same order always produces the same key across retries and resumes.
    idempotency_key = f"charge:{state['order_id']}"

    provider.charge(
        customer_id=state["customer_id"],
        amount=state["amount"],
        idempotency_key=idempotency_key,
    )

    # Observability only. A retry must not depend on this return value.
    return {"last_payment_key": idempotency_key, "charged": True}
```

如果没有持久化的业务标识，可先在独立节点中生成并保存键，再执行副作用操作。要在进程崩溃后仍能工作，中间的检查点必须已经持久化。这种模式请使用[同步持久性](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#durability-modes)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import uuid

def reserve_key(state: State) -> dict:
    # Own node so the key is checkpointed before anything external runs.
    return {"payment_key": state.get("payment_key") or str(uuid.uuid4())}

def charge_customer(state: State) -> dict:
    provider.charge(..., idempotency_key=state["payment_key"])
    return {"charged": True}
```

有两个要求：

1. **键可以从持久化状态重新生成。** 在新进程中重试或恢复，仍能构造出同一个键。
2. **外部服务确实使用此键。** 依赖它之前，请查看服务商的说明。

### 未收到确认时，将结果视为未知 {#treat-a-missing-acknowledgement-as-unknown}

如果服务商已提交操作，但确认响应丢失，图就没有本地记录，尽管副作用可能已发生。服务商支持去重时，用同一个键重试可以避免盲目重复执行，但原先的结果仍未知。本地状态缺失只表示结果未知，不能证明操作没发生。执行补偿或继续前，先向服务商查询该操作的状态。

如果无法在 API 层让副作用具有幂等性，请将它们移出可重试节点。例如，用尽重试机会后，在[错误处理器](#error-handling)中执行；或交给按任务 ID 去重的独立工作节点。

## 超时 {#timeouts}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

[`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 的 `timeout=` 参数限制节点单次尝试的最长运行时长。可传入秒数、`timedelta`，或用 [`TimeoutPolicy`](https://reference.langchain.com/python/langgraph/types/TimeoutPolicy) 分别设置运行和空闲上限：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from datetime import timedelta
from langgraph.types import TimeoutPolicy

# Simple wall-clock cap
builder.add_node("call_model", call_model, timeout=60)
builder.add_node("call_model", call_model, timeout=timedelta(minutes=2))

# Separate run and idle limits
builder.add_node(
    "call_model",
    call_model,
    timeout=TimeoutPolicy(run_timeout=120, idle_timeout=30),
)
```

> [!WARNING]
>
> 节点超时只适用于**异步**节点。为同步节点设置 `timeout` 会在编译时被拒绝。需要封装阻塞式 I/O 时，可在异步节点中使用 `asyncio.to_thread`。

### 运行超时 {#run-timeout}

`run_timeout` 是单次尝试实际经过时间的硬上限。无论节点如何活动，计时都不会重置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import TimeoutPolicy

builder.add_node(
    "call_model",
    call_model,
    timeout=TimeoutPolicy(run_timeout=120),
)
```

超出限制后，LangGraph 会抛出 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)，清除这次失败尝试的所有写入，再由重试策略决定是否重试。

### 空闲超时 {#idle-timeout}

`idle_timeout` 是会随进度重置的上限。只有在指定时间内观察不到节点进展，才会触发。与 `run_timeout` 不同，节点每次发出进度信号都会重置计时器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder.add_node(
    "call_model",
    call_model,
    timeout=TimeoutPolicy(idle_timeout=30),
)
```

可以同时设置 `run_timeout` 和 `idle_timeout`。先触发的一方会取消本次尝试。

#### 进度信号 {#progress-signals}

在默认的 `refresh_on="auto"` 设置下，下列任一事件都会重置空闲计时器：

* 通过 `CONFIG_KEY_SEND` 写入状态。
* 流式输出，例如异步流产生一个数据块。
* 调度子任务。
* 调用运行时的流写入器。
* 节点或其后代发出的任意 LangChain 回调事件，例如大语言模型词元、工具调用、链开始或结束。

#### 心跳模式 {#heartbeat-mode}

设置 `refresh_on="heartbeat"`，只允许显式的 `runtime.heartbeat()` 调用刷新计时器。如果需要严格定义空闲状态，避免频繁发事件的下游任务不断重置计时器，可以用这一模式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
builder.add_node(
    "call_model",
    call_model,
    timeout=TimeoutPolicy(idle_timeout=30, refresh_on="heartbeat"),
)
```

#### 手动发送心跳 {#manual-heartbeats}

对于不会自然产生进度信号的长时间任务，可调用 `runtime.heartbeat()` 手动重置空闲计时器：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.graph import StateGraph, START, END
from langgraph.runtime import Runtime
from langgraph.types import TimeoutPolicy
from typing_extensions import TypedDict

class State(TypedDict):
    result: str

async def long_running_node(state: State, runtime: Runtime) -> State:
    for batch in fetch_batches():
        process(batch)
        runtime.heartbeat()  # [!code highlight]
    return {"result": "done"}

builder = StateGraph(State)
builder.add_node(
    "long_running_node",
    long_running_node,
    timeout=TimeoutPolicy(idle_timeout=30, refresh_on="heartbeat"),
)
builder.add_edge(START, "long_running_node")
builder.add_edge("long_running_node", END)
```

如果当前尝试没有空闲计时，`runtime.heartbeat()` 不执行任何操作，因此可以无条件调用它。

### NodeTimeoutError {#nodetimeouterror}

超时触发时，LangGraph 会抛出 [`NodeTimeoutError`](https://reference.langchain.com/python/langgraph/errors/NodeTimeoutError)，其中包含有关触发了哪类限制的结构化信息：

| 属性 | 类型 | 说明 |
| - | - | - |
| `node` | `str` | 执行超时的节点名称。 |
| `elapsed` | `float` | 触发超时前经过的秒数。 |
| `kind` | `Literal["idle", "run"]` | 触发的是哪一种超时。 |
| `idle_timeout` | `float \| None` | 配置的空闲超时秒数，如有设置。 |
| `run_timeout` | `float \| None` | 配置的运行超时秒数，如有设置。 |

`NodeTimeoutError` 默认允许重试。`timeout` 可直接与重试策略配合使用：每次尝试重新开始计时，已超时的尝试的写入会在下次重试前被清除：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import RetryPolicy, TimeoutPolicy

builder.add_node(
    "call_model",
    call_model,
    timeout=TimeoutPolicy(idle_timeout=30),
    retry_policy=RetryPolicy(max_attempts=3),
)
```

### 通过 Send 动态设置超时 {#dynamic-timeouts-with-send}

用 [`Send`](https://reference.langchain.com/python/langgraph/types/Send) 动态分发节点，例如采用 MapReduce 模式时，可以直接在 `Send` 上设置超时，只为这次分发覆盖目标节点的静态超时：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Send, TimeoutPolicy

def fan_out(state: OverallState):
    return [
        Send("process_item", {"item": item}, timeout=TimeoutPolicy(idle_timeout=15))
        for item in state["items"]
    ]
```

如果 `Send` 没有指定超时，就使用目标节点在 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 时设置的超时。这样可以先给节点设默认超时，再为个别调用设置更严格的限制。

## 错误处理 {#error-handling}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

节点失败且用尽重试机会后，会调用错误处理器。它接收当前状态，可以更新状态，或通过 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 路由到别的节点。这适用于希望执行补偿流程（Saga 模式）、妥善恢复而不是终止整张图的场景。

向 [`add_node`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/add_node) 传入 `error_handler=`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError
from langgraph.types import Command, RetryPolicy
from langgraph.graph import StateGraph, START
from typing_extensions import TypedDict

class State(TypedDict):
    status: str

def charge_payment(state: State) -> State:
    raise RuntimeError("payment gateway timeout")

def payment_error_handler(state: State, error: NodeError) -> Command:
    return Command(
        update={"status": f"compensated: {error.error}"},
        goto="finalize",
    )

def finalize(state: State) -> State:
    return state

graph = (
    StateGraph(State)
    .add_node(
        "charge_payment",
        charge_payment,
        retry_policy=RetryPolicy(max_attempts=3, retry_on=ConnectionError),
        error_handler=payment_error_handler,
    )
    .add_node("finalize", finalize)
    .add_edge(START, "charge_payment")
    .compile()
)
```

只有重试策略用尽时才调用处理器；如果未配置重试策略，失败后会立即调用。重试策略与错误处理器互相独立，可以分别配置何时重试、何时补偿。

### NodeError {#nodeerror}

错误处理器通过类型为 `error: NodeError` 的参数取得失败上下文。该参数通过类型注解注入，与 `runtime: Runtime` 的模式相同：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError

def my_handler(state: State, error: NodeError) -> Command:
    print(f"Node {error.node} failed with: {error.error}")
    return Command(update={"status": "recovered"}, goto="next_step")
```

[`NodeError`](https://reference.langchain.com/python/langgraph/errors/NodeError) 是一个冻结的数据类，有两个字段：

| 属性 | 类型 | 说明 |
| - | - | - |
| `node` | `str` | 执行失败的节点名称。 |
| `error` | `BaseException` | 失败节点抛出的异常。 |

`error: NodeError` 参数是可选的。处理器不需要失败上下文时，可以使用更简单的签名，例如 `(state)` 或 `(state, runtime)`。

### 使用 Command 路由 {#route-with-command}

错误处理器可返回 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，更新状态并路由到特定节点，实现 Saga 或补偿模式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError
from langgraph.types import Command, RetryPolicy
from langgraph.graph import StateGraph, START
from typing_extensions import TypedDict

class State(TypedDict):
    status: str

def reserve_inventory(state: State) -> State:
    return {"status": "reserved"}

def charge_payment(state: State) -> State:
    raise RuntimeError("payment timeout")

def payment_error_handler(state: State, error: NodeError) -> Command:
    return Command(
        update={"status": f"compensated_after_{error.node}: {error.error}"},
        goto="finalize",
    )

def finalize(state: State) -> State:
    return state

graph = (
    StateGraph(State)
    .add_node("reserve_inventory", reserve_inventory)
    .add_node(
        "charge_payment",
        charge_payment,
        retry_policy=RetryPolicy(max_attempts=3, retry_on=ConnectionError),
        error_handler=payment_error_handler,
    )
    .add_node("finalize", finalize)
    .add_edge(START, "reserve_inventory")
    .add_edge("reserve_inventory", "charge_payment")
    .compile()
)
```

`charge_payment` 遇到 `ConnectionError` 时最多重试 3 次。如果用尽重试机会，或错误不是 `ConnectionError`，处理器会更新状态并路由到 `finalize`，用补偿来代替终止图。

### 恢复时保留失败信息 {#resume-safe-failures}

> [!NOTE]
>
> 失败的来历会保存到检查点。如果节点失败后、处理器完成前，图发生中断或进程崩溃，从检查点恢复时，处理器会看到相同的 `NodeError` 上下文。

### 调用 `interrupt()` 时的行为 {#behavior-with-interrupt}

> [!WARNING]
>
> 节点内的 `interrupt()` **不会**进入错误处理器。中断使用 `GraphBubbleUp` 机制暂停图，等待人工介入，因此绕过重试策略和错误处理器。图照常暂停。

### 子图失败 {#subgraph-failures}

如果节点封装了一张子图，而子图抛出未处理的异常，该异常会传到父节点。如果父节点设有错误处理器，处理器会被调用，`error.error` 包含子图异常。

## 恢复策略 {#recovery-strategies}

重试与错误处理器负责自动再试，并在重试耗尽后进行补偿。另外两种常见模式由应用在节点逻辑中处理：

| 策略 | 由谁解决 | 机制 |
| - | - | - |
| 暂时性错误 | 系统 | 节点的[重试策略](#retries)。 |
| 重试后仍可恢复的失败 | 开发者 | [`error_handler` / `errorHandler`](#error-handling)，使用 Saga 或补偿。 |
| 大语言模型可以恢复的错误 | 大语言模型 | 把错误存入状态，用 [`Command`](https://reference.langchain.com/python/langgraph/types/Command) 路由回模型。 |
| 用户可以解决的错误 | 人工 | 用 [`interrupt()`](https://docs.langchain.com/oss/python/langgraph/interrupts) 暂停。 |
| 意外错误 | 开发者 | 让异常向外传播，使本次运行失败。 |

### 大语言模型可以恢复的错误 {#llm-recoverable-errors}

如果模型能纠正工具调用或解析中的失败，请在节点里捕获错误，将它写入状态，再路由回智能体，让大语言模型根据错误调整：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal

from langgraph.types import Command
from typing_extensions import TypedDict


class ToolError(Exception):
    """Raised when a tool call fails in a way the model can correct."""


class State(TypedDict):
    tool_call: str
    tool_result: str | None


def run_tool(tool_call: str) -> str:
    if tool_call == "bad":
        raise ToolError("invalid args")
    return f"ok:{tool_call}"


def execute_tool(state: State) -> Command[Literal["agent", "execute_tool"]]:
    try:
        result = run_tool(state["tool_call"])
        return Command(update={"tool_result": result}, goto="agent")
    except ToolError as e:
        # Let the LLM see what went wrong and try again
        return Command(
            update={"tool_result": f"Tool error: {e}"},
            goto="agent",
        )
```

这是应用层的控制流，不是 `error_handler`。节点处理已知的失败情况，让本次运行继续。

### 意外错误 {#unexpected-errors}

不要捕获无法处理的失败。如果没有匹配的重试策略或错误处理器，让异常向外传播并使运行失败，以便修复问题：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing_extensions import TypedDict


class EmailAgentState(TypedDict):
    draft_response: str


class EmailService:
    def send(self, body: str) -> None:
        raise RuntimeError(f"SMTP unavailable while sending: {body}")


email_service = EmailService()


def send_reply(state: EmailAgentState) -> EmailAgentState:
    # Do not catch unexpected failures here. Let them bubble up and fail the run.
    email_service.send(state["draft_response"])
    return state
```

## 图级默认设置 {#graph-defaults}

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

无需在每次 `add_node` 调用中重复传入相同的 `retry_policy=`、`error_handler=`、`timeout=` 或 `cache_policy=`。使用 [`set_node_defaults`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/set_node_defaults)，即可集中设置图级默认值：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError
from langgraph.types import RetryPolicy, TimeoutPolicy
from langgraph.graph import StateGraph, START
from typing_extensions import TypedDict

class State(TypedDict):
    status: str

def default_error_handler(state: State, error: NodeError) -> State:
    return {"status": f"handled: {error.error}"}

graph = (
    StateGraph(State)
    .set_node_defaults(
        retry_policy=RetryPolicy(max_attempts=3),
        error_handler=default_error_handler,
        timeout=TimeoutPolicy(run_timeout=30),
    )
    .add_node("step_a", step_a)
    .add_node("step_b", step_b)
    .add_edge(START, "step_a")
    .compile()
)
```

此时，`step_a` 与 `step_b` 共用相同的重试策略、错误处理器和超时，无需重复设置。

### 优先级 {#precedence}

直接传给 `add_node()` 的节点级值始终覆盖 `set_node_defaults()` 设定的默认值。默认值在 `compile()` 时确定，因此 `set_node_defaults()` 可以写在 `add_node()` 前面或后面：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph = (
    StateGraph(State)
    .set_node_defaults(error_handler=default_error_handler)
    .add_node("step_a", step_a)                                     # uses default_error_handler
    .add_node("step_b", step_b, error_handler=custom_error_handler) # uses custom_error_handler
    .add_edge(START, "step_a")
    .compile()
)
```

### 默认错误处理器 {#default-error-handler}

当每次图运行都对应一个外部流程（例如后台作业表中的一行），且任何未处理的节点失败都应把该流程标为失败时，`error_handler` 默认值特别有用。这样不必在每个 `add_node` 上重复写 `error_handler=`。某个步骤需要专属逻辑时，节点自己的处理器仍然优先：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.errors import NodeError
from langgraph.graph import StateGraph, START
from langgraph.types import Command, RetryPolicy
from typing_extensions import TypedDict

class State(TypedDict):
    process_id: str
    status: str

def fetch_data(state: State) -> State:
    return {"status": "fetched"}

def charge_payment(state: State) -> State:
    raise RuntimeError("payment timeout")

def finalize(state: State) -> State:
    return state

def mark_process_failed(state: State, error: NodeError) -> State:
    # Persist failure on the external process row keyed by process_id.
    return {"status": f"failed at {error.node}: {error.error}"}

def refund_payment(state: State, error: NodeError) -> Command:
    return Command(
        update={"status": f"compensated after {error.node}"},
        goto="finalize",
    )

graph = (
    StateGraph(State)
    .set_node_defaults(
        retry_policy=RetryPolicy(max_attempts=3),
        error_handler=mark_process_failed,
    )
    .add_node("fetch_data", fetch_data)  # uses mark_process_failed
    .add_node(
        "charge_payment",
        charge_payment,
        error_handler=refund_payment,  # overrides the graph-wide default
    )
    .add_node("finalize", finalize)
    .add_edge(START, "fetch_data")
    .add_edge("fetch_data", "charge_payment")
    .compile()
)
```

如果 `fetch_data` 用尽重试机会后仍失败，会运行 `mark_process_failed`。如果是 `charge_payment` 用尽重试机会后仍失败，则运行 `refund_payment`，因为节点级处理器覆盖了默认值。

处理器接受[错误处理](#error-handling)中介绍的 `(state, error: NodeError)` 签名。若需要读取 `thread_id` 等配置值，还可以将 `RunnableConfig` 作为可选的第三个参数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.runnables import RunnableConfig

def mark_process_failed(
    state: State, error: NodeError, config: RunnableConfig
) -> State:
    thread_id = config["configurable"].get("thread_id")
    return {"status": f"failed on thread {thread_id}: {error.error}"}
```

### 适用范围 {#applicability-matrix}

并非所有默认值都适用于所有节点类型。通过 `add_node(error_handler=...)` 注册的错误处理器节点不会应用某些默认值，以免出现不安全的行为：

| `set_node_defaults` 参数 | 适用于普通节点 | 适用于错误处理器节点 | 原因 |
| - | - | - | - |
| `retry_policy` | ✅ | ✅ | 处理器遇到暂时性失败时也应重试。 |
| `timeout` | ✅ | ✅ | 卡住的处理器应该像卡住的普通节点一样被取消。 |
| `error_handler` | ✅ | ❌ | 处理器不能捕获自身的错误。 |
| `cache_policy` | ✅ | ❌ | 缓存处理器结果不安全。 |

### 作用域 {#scope}

子图**不会**继承其父图设置的默认值。每张图维护自己的默认设置。

## 平滑关闭 {#graceful-shutdown}

协作式关闭可在当前超级步完成后停止正在运行的图，并保存可恢复的检查点。这适合处理 SIGTERM 信号，或配合需要在不丢失工作成果的情况下回收资源的外部监督进程。

> [!NOTE]
>
> 需要 `langgraph>=1.2`。

创建一个 [`RunControl`](https://reference.langchain.com/python/langgraph/runtime/RunControl)，作为 `control=` 传给 `invoke` 或 `stream`。从任意线程调用 `request_drain()`，发出需要停止运行的信号：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.runtime import RunControl
from langgraph.errors import GraphDrained

control = RunControl()

# In a signal handler or supervisor:
# control.request_drain("sigterm")

try:
    result = graph.invoke(inputs, config, control=control)
except GraphDrained as e:
    # The graph stopped early and saved a checkpoint.
    # Resume later with the same config.
    print(f"Drained: {e.reason}")
```

### 运行行为 {#semantics}

平滑停止是协作式的，在两个超级步之间生效，不会抢占已在运行的工作：

| 场景 | 行为 |
| - | - |
| 节点正在执行 | 节点继续运行到完成，在下一个超级步边界停止。 |
| 设置了重试策略的节点正在重试 | 重试继续到成功或耗尽机会，之后再停止。 |
| 图在收到停止请求的同一刻自然结束 | 正常返回。检查 `control.drain_requested`，判断是否收到过停止请求。 |
| 还有后续超级步 | 抛出 `GraphDrained(reason)`，保存可恢复的检查点。 |
| 子图请求停止 | `GraphDrained` 向上传到父图，让父图在自己的下一个超级步边界停止。 |

### 在平滑停止后恢复 {#resume-after-drain}

沿用同一个 `thread_id`，用 `invoke(None, config)` 恢复已平滑停止的运行：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
result = graph.invoke(None, config)
```

### 在节点内查看平滑停止状态 {#read-drain-state-inside-a-node}

可以通过 `runtime` 参数查看平滑停止状态，在到达超级步边界之前调整节点行为：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.runtime import Runtime

async def my_node(state: State, runtime: Runtime) -> State:
    if runtime.drain_requested:
        # Skip expensive work and return a minimal result
        return {"status": "skipped", "reason": runtime.drain_reason}
    return {"status": await do_work()}
```

### SIGTERM 钩子模式 {#sigterm-hook-pattern}

下面是处理进程关闭的推荐方式：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import signal
from langgraph.runtime import RunControl
from langgraph.errors import GraphDrained

control = RunControl()
signal.signal(signal.SIGTERM, lambda *_: control.request_drain("sigterm"))

try:
    result = graph.invoke(inputs, config, control=control)
except GraphDrained as e:
    log.info("graph drained: %s", e.reason)
    # Resume on next startup with the same config
```

> [!NOTE]
>
> `request_drain()` 不会取消正在运行的 asyncio 任务，也不会强行结束线程。如果需要硬性的时间上限，请将平滑停止与适当的超时和任务取消机制配合使用。

## 限制 {#limitations}

* **超时只适用于异步节点**：配置了 `timeout` 的同步节点会在编译时被拒绝。
* **每个节点只能有一个处理器**：每个节点最多配置一个 `error_handler`。
* **处理器自身的失败会向外传播**：如果错误处理器也抛出异常，就像节点没有处理器一样传播该异常。
* **子图不会继承 `set_node_defaults`**：每张图独立管理自己的默认值。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/fault-tolerance.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
