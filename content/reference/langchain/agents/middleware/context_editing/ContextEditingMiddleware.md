---
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware"
title: "ContextEditingMiddleware"
kind: "class"
descriptionZh: "自动清理工具结果，控制模型上下文的大小。"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEditingMiddleware"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L187"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

自动清理工具结果，控制模型上下文的大小。

当输入的 token 总数超过配置的阈值时，中间件会依次应用编辑策略。目前支持 [`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit)，其行为与 Anthropic 的 `clear_tool_uses_20250919` 一致。详见 [Anthropic 文档](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool)。

## 签名 {#signature}

```python
ContextEditingMiddleware(
    self,
    *,
    edits: Iterable[ContextEdit] | None = None,
    token_count_method: Literal['approximate', 'model'] = 'approximate',
    token_counter: TokenCounter | None = None,
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="edits"></span>`edits` | `Iterable[ContextEdit] \| None` | 否 | 要依次应用的编辑策略。默认只使用一个 [`ClearToolUsesEdit`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ClearToolUsesEdit)，沿用 Anthropic 的默认设置。 默认值：`None`。 |
| <span id="token_count_method"></span>`token_count_method` | `Literal['approximate', 'model']` | 否 | 选择 `'approximate'` 时近似统计 token，速度较快但精度较低；选择 `'model'` 时由聊天模型精确统计，精度更高但可能较慢。若提供了 `token_counter`，则忽略此选项。 默认值：`'approximate'`。 |
| <span id="token_counter"></span>`token_counter` | `TokenCounter \| None` | 否 | 可选的自定义函数，用来统计一组消息的 token 数。与 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 一样，一旦提供此函数，它就优先于 `token_count_method`。内置估算对中文、日文或韩文占比很高的对话不够准确，或希望直接使用提供方专用的分词器而不实现 `get_num_tokens_from_messages` 时，可以传入此函数。 默认值：`None`。 |

## 继承关系 {#extends}

- [`AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware)

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    edits: Iterable[ContextEdit] | None = None,
    token_count_method: Literal['approximate', 'model'] = 'approximate',
    token_counter: TokenCounter | None = None,
) -> None:
    ...
```


## 属性 {#properties}

- <span id="member-edits-0"></span>`edits`：依次应用的编辑策略列表，类型为 `list[ContextEdit]`。
- <span id="member-token_count_method-1"></span>`token_count_method`：内置的 token 计数方式。
- <span id="member-token_counter-2"></span>`token_counter`：可选的自定义 token 计数函数。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/wrap_model_call)：先应用上下文编辑，再将处理后的消息交给 `handler` 调用模型。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/awrap_model_call)：先应用上下文编辑，再通过异步 `handler` 调用模型。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)：传给中间件节点的状态模式。
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)：中间件额外注册的工具。
- <span id="inherited-AgentMiddleware-trace_policy-2"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)：此中间件钩子的可选追踪策略。
- <span id="inherited-AgentMiddleware-transformers-3"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)：中间件注册的流转换器工厂。
- <span id="inherited-AgentMiddleware-name-4"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)：此中间件实例的名称。
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)：智能体开始运行前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)：智能体开始运行前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)：调用模型前执行的逻辑。
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)：调用模型前异步执行的逻辑。
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)：模型调用后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)：模型调用后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)：智能体完成运行后执行的逻辑。
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)：智能体完成运行后异步执行的逻辑。
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)：拦截工具执行，可用于重试、监控或修改调用。
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)：异步拦截工具执行，可用于重试、监控或修改调用。

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
