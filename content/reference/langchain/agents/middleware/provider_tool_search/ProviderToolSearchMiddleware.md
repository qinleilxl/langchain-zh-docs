---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware"
title: "ProviderToolSearchMiddleware"
qualifiedName: "langchain.agents.middleware.provider_tool_search.ProviderToolSearchMiddleware"
descriptionZh: "通过提供商原生的工具搜索功能延迟加载指定的工具。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/provider_tool_search.py#L57"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过提供商原生的工具搜索功能延迟加载指定的工具。

此中间件通过 `extras["defer_loading"]` 标记要延迟加载的工具，并注入提供商的服务端工具搜索工具。这样就不必在每轮都发送全部工具的架构：提供商只在模型需要某个工具时获取其完整输入架构。绑定的工具较多时，这能减少请求的数据量。

工具名称或实例出现在 `searchable_tools` 中，或工具已有 `extras["defer_loading"] is True` 标记时，会延迟加载该工具。

仅支持提供服务端工具搜索的提供商。此版本支持 Anthropic 和 OpenAI，并根据绑定的模型推断提供商。

**警告**

该功能依赖提供商原生的工具搜索，仅对受支持的提供商生效。如果有工具需要延迟加载，但无法识别模型的提供商，或者该提供商不支持工具搜索，模型调用会抛出 `ValueError`。没有需要延迟加载的工具时，请求会原样传递，与提供商无关。

## 签名 {#signature}

```python
ProviderToolSearchMiddleware(
    *,
    searchable_tools: list[ToolIdentifier] | None = None,
)
```

## 说明 {#description}

**示例**

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ProviderToolSearchMiddleware

agent = create_agent(
    "anthropic:claude-opus-4-8",
    tools=[get_weather, send_email, lookup_order],
    middleware=[ProviderToolSearchMiddleware(searchable_tools=["lookup_order"])],
)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="searchable_tools"></span>`searchable_tools` | `list[ToolIdentifier] \| None` | 否 | 通过提供商原生工具搜索延迟加载的工具实例或工具名称。默认值：`None`。 |

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    *,
    searchable_tools: list[ToolIdentifier] | None = None,
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `searchable_tools` | `list[ToolIdentifier] \| None` |

## 属性 {#properties}

- <span id="member-searchable_tool_names-0"></span>[`searchable_tool_names`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware/searchable_tool_names)：构造时指定、需要通过提供商工具搜索延迟加载的工具名称集合。传入的工具实例会按其名称加入集合。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware/wrap_model_call)：调用模型前，先将指定工具设为延迟加载。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware/awrap_model_call)：异步调用模型前，先将指定工具设为延迟加载。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-trace_policy-2"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy)
- <span id="inherited-AgentMiddleware-transformers-3"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-4"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
