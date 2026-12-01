---
source: https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec
title: StateNodeSpec
kind: class
descriptionZh: 保存一个状态图节点的实现、输入模式和执行配置。
qualifiedName: langgraph.graph._node.StateNodeSpec
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/graph/_node.py#L90
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

带有 `slots=True` 的数据类，记录节点的实现、输入模式、可选元数据和运行策略。编译图时会读取这些配置，生成相应的 `PregelNode`。

## 签名 {#signature}

```python
StateNodeSpec(
    runnable: StateNode[NodeInputT, ContextT],
    metadata: dict[str, Any] | None,
    input_schema: type[NodeInputT],
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None,
    cache_policy: CachePolicy | None,
    is_error_handler: bool = False,
    error_handler_node: str | None = None,
    ends: tuple[str, ...] | dict[str, str] | None = EMPTY_SEQ,
    defer: bool = False,
    timeout: TimeoutPolicy | None = None,
    trace_policy: TracePolicy | None = None,
)
```

## 继承关系 {#extends}

- `Generic[NodeInputT, ContextT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    runnable: StateNode[NodeInputT, ContextT],
    metadata: dict[str, Any] | None,
    input_schema: type[NodeInputT],
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None,
    cache_policy: CachePolicy | None,
    is_error_handler: bool = False,
    error_handler_node: str | None = None,
    ends: tuple[str, ...] | dict[str, str] | None = EMPTY_SEQ,
    defer: bool = False,
    timeout: TimeoutPolicy | None = None,
    trace_policy: TracePolicy | None = None,
) -> None
```

## 属性 {#properties}

- <span id="member-runnable-0"></span>[`runnable`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/runnable)：`StateNode[NodeInputT, ContextT]`。要运行的节点实现。
- <span id="member-metadata-1"></span>[`metadata`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/metadata)：`dict[str, Any] | None`。与图节点关联的自定义元数据。
- <span id="member-input_schema-2"></span>[`input_schema`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/input_schema)：`type[NodeInputT]`。决定节点读入哪些状态字段的输入模式。
- <span id="member-retry_policy-3"></span>[`retry_policy`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/retry_policy)：`RetryPolicy | Sequence[RetryPolicy] | None`。节点失败后使用的重试策略。
- <span id="member-cache_policy-4"></span>[`cache_policy`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/cache_policy)：`CachePolicy | None`。节点结果的缓存策略。
- <span id="member-is_error_handler-5"></span>[`is_error_handler`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/is_error_handler)：`bool = False`。标记一个节点是否用作错误处理节点。
- <span id="member-error_handler_node-6"></span>[`error_handler_node`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/error_handler_node)：`str | None = None`。关联的错误处理节点名。
- <span id="member-ends-7"></span>[`ends`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/ends)：`tuple[str, ...] | dict[str, str] | None = EMPTY_SEQ`。记录节点声明的潜在目标。
- <span id="member-defer-8"></span>[`defer`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/defer)：`bool = False`。控制是否将节点推迟到图的运行即将结束时执行。
- <span id="member-timeout-9"></span>[`timeout`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/timeout)：`TimeoutPolicy | None = None`。指定节点单次执行尝试的超时策略。
- <span id="member-trace_policy-10"></span>[`trace_policy`](https://reference.langchain.com/python/langgraph/graph/_node/StateNodeSpec/trace_policy)：`TracePolicy | None = None`。控制节点自身的追踪记录。
