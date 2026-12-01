---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolCallRequest
title: ToolCallRequest
kind: class
descriptionZh: 传给工具调用拦截器的执行请求。
qualifiedName: langgraph.prebuilt.tool_node.ToolCallRequest
version: 1.1.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/langgraph/prebuilt/tool_node.py#L140
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/LICENSE
---

传给工具调用拦截器的工具执行请求。

## 签名 {#signature}

```python
ToolCallRequest(
    self,
    tool_call: ToolCall,
    tool: BaseTool | None,
    state: Any,
    runtime: ToolRuntime,
)
```

## 构造函数 {#constructors}

```python
__init__(
    self,
    tool_call: ToolCall,
    tool: BaseTool | None,
    state: Any,
    runtime: ToolRuntime,
) -> None
```

| 名称 | 类型 |
|------|------|
| `tool_call` | `ToolCall` |
| `tool` | `BaseTool \| None` |
| `state` | `Any` |
| `runtime` | `ToolRuntime` |


## 属性 {#properties}

- `tool_call`
- `tool`
- `state`
- `runtime`

## 方法 {#methods}

- [`override()`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolCallRequest/override)
