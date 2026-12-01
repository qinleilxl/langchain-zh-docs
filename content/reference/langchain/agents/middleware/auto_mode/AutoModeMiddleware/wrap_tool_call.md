---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/auto_mode/AutoModeMiddleware/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.auto_mode.AutoModeMiddleware.wrap_tool_call"
descriptionZh: "执行低风险的工具调用，或返回调用被阻止的错误结果。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/auto_mode.py#L178"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

执行低风险的工具调用，或返回调用被阻止的错误结果。

## 签名 {#signature}

```python
def wrap_tool_call(
    self,
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage | Command[Any]],
) -> ToolMessage | Command[Any]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 工具调用请求及当前智能体状态。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], ToolMessage \| Command[Any]]` | 是 | 执行工具的可调用对象。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

低风险调用的工具结果，或调用被阻止时的错误 `ToolMessage`。

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
