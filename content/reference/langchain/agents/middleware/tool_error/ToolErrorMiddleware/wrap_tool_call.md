---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_error/ToolErrorMiddleware/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.tool_error.ToolErrorMiddleware.wrap_tool_call"
descriptionZh: "拦截工具执行，将处理程序选择处理的异常转换为错误消息。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_error.py#L133"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

拦截工具执行，将处理程序选择处理的异常转换为错误消息。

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
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 工具调用请求，包含调用字典、`BaseTool`、状态和运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], ToolMessage \| Command[Any]]` | 是 | 用于执行工具的可调用对象。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

最终结果，为 `ToolMessage` 或 `Command`。

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
