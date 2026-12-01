---
source: https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware
title: AgentMiddleware
kind: class
descriptionZh: 中间件基类，可通过钩子在智能体执行过程中读写状态或包装调用。
qualifiedName: langchain.agents.middleware.types.AgentMiddleware
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L387
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
class AgentMiddleware(Generic[StateT, ContextT, ResponseT]):
    ...
```

`StateT`、`ContextT` 和 `ResponseT` 分别表示智能体状态、运行上下文和结构化响应类型；默认分别为 `AgentState[Any]`、`None`、`Any`。

## 属性 {#properties}

### `state_schema` {#member-state_schema-0}

类型为 `type[StateT]`。用于定义传给中间件节点的状态。默认内部类型继承自 [`AgentState`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState)。要添加自定义字段，声明扩展 `AgentState` 的 `TypedDict`，再在子类上设置 `state_schema`。创建图时，框架会把这些字段与其他中间件和智能体的状态类型合并。

### `tools` {#member-tools-1}

类型为 `Sequence[BaseTool]`。中间件额外注册给智能体的工具。

### `trace_policy` {#member-trace_policy-2}

类型为 `TracePolicy | None`，默认 `None`。控制中间件钩子 span 记录的信息；钩子 span 与内部模型调用自己的 span 分开。

### `transformers` {#member-transformers-3}

类型为 `Sequence[TransformerFactory]`，默认空元组。每次调用按作用域创建新的流转换器。在编译图时排在默认 `ToolCallTransformer` 之后、[`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 显式传入的转换器之前。

### `name` {#member-name-4}

中间件实例名称，默认返回类名，可覆盖。

## 钩子方法 {#methods}

按需覆盖钩子；不必实现全部方法。下表中的每组有同步及异步版本，方法的完整签名可在英文成员页查阅。

| 时机 | 同步方法 | 异步方法 |
| --- | --- | --- |
| 智能体开始前 | [`before_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent) | [`abefore_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent) |
| 模型调用前 | [`before_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model) | [`abefore_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model) |
| 模型响应后 | [`after_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model) | [`aafter_model`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model) |
| 包装模型调用 | [`wrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call) | [`awrap_model_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call) |
| 智能体结束后 | [`after_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent) | [`aafter_agent`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent) |
| 包装工具调用 | [`wrap_tool_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call) | [`awrap_tool_call`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call) |

有关完整示例，请参阅[自定义中间件指南](/docs/middleware/custom/)。
