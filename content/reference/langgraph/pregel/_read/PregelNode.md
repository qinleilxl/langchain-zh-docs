---
source: https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode
title: PregelNode
kind: class
descriptionZh: 保存构建 Pregel 节点可执行任务所需的各项配置。
qualifiedName: langgraph.pregel._read.PregelNode
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_read.py#L97
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

保存构建 Pregel 节点可执行任务所需的各项配置。

图运行时不会把该容器当作 Runnable 直接调用，而是使用其中的输入通道、执行逻辑和写入器来构建 [`PregelExecutableTask`](https://reference.langchain.com/python/langgraph/types/PregelExecutableTask)。可以用 [`NodeBuilder`](https://reference.langchain.com/python/langgraph/pregel/main/NodeBuilder) 逐步配置节点。

## 签名 {#signature}

```python
class PregelNode: ...
```

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    channels: str | list[str],
    triggers: Sequence[str],
    mapper: Callable[[Any], Any] | None = None,
    writers: list[Runnable] | None = None,
    tags: list[str] | None = None,
    metadata: Mapping[str, Any] | None = None,
    trace_policy: TracePolicy | None = None,
    bound: Runnable[Any, Any] | None = None,
    retry_policy: RetryPolicy | Sequence[RetryPolicy] | None = None,
    cache_policy: CachePolicy | None = None,
    is_error_handler: bool = False,
    error_handler_node: str | None = None,
    subgraphs: Sequence[PregelProtocol] | None = None,
    timeout: float | timedelta | TimeoutPolicy | None = None,
) -> None: ...
```

## 参数 {#parameters}

- `channels`：向 `bound` 提供输入的通道。指定单个名称时，通道非空才调用节点，并传入通道值；指定列表时，节点接收以通道名为键的字典。
- `triggers`：触发此节点的通道名列表。运行时会在下一步根据这些通道收到的更新调度节点。
- `mapper`：可选的转换函数，在把通道输入交给 `bound` 之前调用。
- `writers`：在 `bound` 之后运行的写入器列表，负责把节点输出写入相应通道。
- `tags`：附加到节点的追踪标签。
- `metadata`：为追踪附加到节点的元数据。
- `trace_policy`：可选的追踪策略，控制此节点的运行记录要保留哪些信息。
- `bound`：节点绑定的 Runnable，封装节点的主要逻辑并接收通道输入。没有显式绑定时使用原样返回输入的默认 Runnable。
- `retry_policy`：调用节点时使用的重试策略。构造时可传入单个策略或策略序列；单个策略会被包装为单元素元组。
- `cache_policy`：调用节点时使用的缓存策略；`None` 表示节点未指定缓存策略。
- `is_error_handler`：此节点是否注册为错误处理节点。
- `error_handler_node`：此节点执行失败时可转交的错误处理节点名；`None` 表示未指定。
- `subgraphs`：此节点使用的子图。未显式指定时，构造函数尝试从绑定的 Runnable 中查找子图。
- `timeout`：单次调用的超时策略，仅支持异步节点。超时会引发 `NodeTimeoutError`；如果配置了重试策略，由该策略决定是否重试。

## 属性 {#properties}

- <span id="member-channels-0"></span>[`channels`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/channels)：向 `bound` 提供输入的通道。
- <span id="member-triggers-1"></span>[`triggers`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/triggers)：触发此节点的通道名列表。
- <span id="member-mapper-2"></span>[`mapper`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/mapper)：可选的转换函数，在把通道输入交给 `bound` 之前调用。
- <span id="member-writers-3"></span>[`writers`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/writers)：在 `bound` 之后运行的写入器列表，负责把节点输出写入相应通道。
- <span id="member-bound-4"></span>[`bound`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/bound)：节点绑定的 Runnable，封装节点的主要逻辑并接收通道输入。
- <span id="member-retry_policy-5"></span>[`retry_policy`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/retry_policy)：调用节点时使用的重试策略。
- <span id="member-cache_policy-6"></span>[`cache_policy`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/cache_policy)：调用节点时使用的缓存策略；`None` 表示节点未指定缓存策略。
- <span id="member-timeout-7"></span>[`timeout`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/timeout)：单次调用的超时策略，仅支持异步节点。
- <span id="member-tags-8"></span>[`tags`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/tags)：附加到节点的追踪标签。
- <span id="member-metadata-9"></span>[`metadata`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/metadata)：为追踪附加到节点的元数据。
- <span id="member-trace_policy-10"></span>[`trace_policy`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/trace_policy)：可选的追踪策略，控制此节点的运行记录要保留哪些信息。
- <span id="member-is_error_handler-11"></span>[`is_error_handler`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/is_error_handler)：此节点是否注册为错误处理节点。
- <span id="member-error_handler_node-12"></span>[`error_handler_node`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/error_handler_node)：此节点执行失败时可转交的错误处理节点名；`None` 表示未指定。
- <span id="member-subgraphs-13"></span>[`subgraphs`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/subgraphs)：此节点使用的子图。
- <span id="member-flat_writers-14"></span>[`flat_writers`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/flat_writers)：返回优化后的写入器列表。
- <span id="member-node-15"></span>[`node`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/node)：返回合并 `bound` 与写入器得到的 Runnable。
- <span id="member-input_cache_key-16"></span>[`input_cache_key`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/input_cache_key)：用于缓存节点输入的键，由输入转换函数和通道名元组组成。

## 方法 {#methods}

- <span id="member-copy-0"></span>[`copy()`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/copy)：复制节点，并用指定字段覆盖副本的配置。
- <span id="member-invoke-1"></span>[`invoke()`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/invoke)：同步调用节点绑定的 Runnable。
- <span id="member-ainvoke-2"></span>[`ainvoke()`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/ainvoke)：异步调用节点绑定的 Runnable。
- <span id="member-stream-3"></span>[`stream()`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/stream)：同步产出节点绑定的 Runnable 的流式输出。
- <span id="member-astream-4"></span>[`astream()`](https://reference.langchain.com/python/langgraph/pregel/_read/PregelNode/astream)：异步产出节点绑定的 Runnable 的流式输出。
