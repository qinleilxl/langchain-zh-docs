---
source: https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware
title: RubricMiddleware
kind: class
descriptionZh: 按评判标准自动评分并迭代生成结果。
status: translated
qualifiedName: deepagents.middleware.rubric.RubricMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/rubric.py#L491
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

根据评判标准（rubric）驱动智能体评估并改进结果的中间件。

只有调用方在调用状态中传入 `rubric` 时才会启用。未提供时，`before_agent` 和 `after_agent` 都不会修改状态，因此可以一直把它放在 `create_deep_agent` 的中间件列表中。

> **判断未达标时的退出原因：**
>
> 评分以 `failed`、`max_iterations_reached` 或 `grader_error` 结束时，中间件不会修改响应消息。智能体输出中的最后一条 `AIMessage` 保持为评估器停止前模型给出的结果。如果需要对未达标的情况执行不同逻辑，请查看以下任意一项：
>
> - 返回状态中的 `_rubric_status`，或已保存检查点的线程通过 `agent.get_state(...)` 取得的状态。
> - `on_evaluation` 回调。
> - `rubric_evaluation_end` 流事件。
>
> 触发 `max_iterations_reached` 时，还会写入一条信息级别的日志。

## 签名 {#signature}

```python
RubricMiddleware(
    self,
    *,
    model: str | BaseChatModel,
    system_prompt: str | None = None,
    tools: Sequence[BaseTool] | None = None,
    grader_middleware: Sequence[AgentMiddleware[Any, Any, Any]] | None = None,
    grader_context_schema: type[Any] | None = None,
    grader_state_schema: type[AgentState[Any]] | None = None,
    prepare_messages_for_grader: Callable[[list[AnyMessage]], list[AnyMessage]] | None = None,
    build_grader_state: Callable[[RubricState, int], Mapping[str, Any]] | None = None,
    max_iterations: int = 3,
    on_evaluation: Callable[[RubricEvaluation], None] | None = None,
)
```

## 参数 {#parameters}

### `model` {#model}

类型：`str | BaseChatModel`。必填。

评估子智能体使用的模型。可传入 `"provider:model-id"` 一类的字符串，或 `BaseChatModel` 实例。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`None`。

自定义评估指令。未设置时使用内置的评估提示词。

### `tools` {#tools}

类型：`Sequence[BaseTool] | None`。可选。默认值：`None`。

评估器在生成 `GraderResponse` 前可以调用的工具。未提供时，评估器仅根据对话记录推理。

### `grader_middleware` {#grader_middleware}

类型：`Sequence[AgentMiddleware[Any, Any, Any]] | None`。可选。默认值：`None`。

应用于嵌套评估智能体的中间件。

### `grader_context_schema` {#grader_context_schema}

类型：`type[Any] | None`。可选。默认值：`None`。

嵌套评估智能体的运行时上下文架构。

### `grader_state_schema` {#grader_state_schema}

类型：`type[AgentState[Any]] | None`。可选。默认值：`None`。

嵌套评估智能体的状态架构。当 `build_grader_state` 添加自定义状态字段时使用。

### `prepare_messages_for_grader` {#prepare_messages_for_grader}

类型：`Callable[[list[AnyMessage]], list[AnyMessage]] | None`。可选。默认值：`None`。

可选。SDK 构造清理过的评估输入之前，对对话消息应用的转换。

### `build_grader_state` {#build_grader_state}

类型：`Callable[[RubricState, int], Mapping[str, Any]] | None`。可选。默认值：`None`。

可选。为嵌套评估输入添加自定义字段的回调。不能替换 SDK 管理的 `messages` 字段。

### `max_iterations` {#max_iterations}

类型：`int`。可选。默认值：`3`。

每次尝试满足一套评判标准时允许的最大评估迭代次数，必须为正整数。若达到上限仍未得到 `satisfied` 判定，智能体将以 `max_iterations_reached` 结束；检测方式见上方说明。

### `on_evaluation` {#on_evaluation}

类型：`Callable[[RubricEvaluation], None] | None`。可选。默认值：`None`。

可选。评分后针对每个 `RubricEvaluation` 运行的回调。回调抛出的异常会记为错误日志并被抑制，不能依赖它控制流程。

## 继承 {#extends}

- `AgentMiddleware[RubricState, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    model: str | BaseChatModel,
    system_prompt: str | None = None,
    tools: Sequence[BaseTool] | None = None,
    grader_middleware: Sequence[AgentMiddleware[Any, Any, Any]] | None = None,
    grader_context_schema: type[Any] | None = None,
    grader_state_schema: type[AgentState[Any]] | None = None,
    prepare_messages_for_grader: Callable[[list[AnyMessage]], list[AnyMessage]] | None = None,
    build_grader_state: Callable[[RubricState, int], Mapping[str, Any]] | None = None,
    max_iterations: int = 3,
    on_evaluation: Callable[[RubricEvaluation], None] | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `model` | `str \| BaseChatModel` |
| `system_prompt` | `str \| None` |
| `tools` | `Sequence[BaseTool] \| None` |
| `grader_middleware` | `Sequence[AgentMiddleware[Any, Any, Any]] \| None` |
| `grader_context_schema` | `type[Any] \| None` |
| `grader_state_schema` | `type[AgentState[Any]] \| None` |
| `prepare_messages_for_grader` | `Callable[[list[AnyMessage]], list[AnyMessage]] \| None` |
| `build_grader_state` | `Callable[[RubricState, int], Mapping[str, Any]] \| None` |
| `max_iterations` | `int` |
| `on_evaluation` | `Callable[[RubricEvaluation], None] \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: RubricState`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/state_schema)
- <span id="member-max_iterations-2"></span>[`max_iterations: max_iterations`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/max_iterations)

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/before_agent)：检测新的评估运行并重置迭代记录。当前 `rubric` 与 `_active_rubric` 不同，或上一轮以 `satisfied`、`max_iterations_reached` 或 `failed` 结束后再次收到同一标准，都视为新的评估运行。此时生成新的 `_current_grading_run_id`，把 `_rubric_iterations` 重置为 0，并清除 `_rubric_status`。未设置 `rubric` 时本次运行不执行评估。
- <span id="member-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/abefore_agent)：`before_agent()` 的异步版本。
- <span id="member-after_agent-2"></span>[`after_agent()`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/after_agent)：对对话记录评分，并决定是否返回模型继续迭代。
- <span id="member-aafter_agent-3"></span>[`aafter_agent()`](https://reference.langchain.com/python/deepagents/middleware/rubric/RubricMiddleware/aafter_agent)：`after_agent()` 的异步版本。
