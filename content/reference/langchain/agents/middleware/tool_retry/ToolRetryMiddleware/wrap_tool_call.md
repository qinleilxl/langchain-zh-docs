---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_retry/ToolRetryMiddleware/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.tool_retry.ToolRetryMiddleware.wrap_tool_call"
descriptionZh: "拦截工具调用，并在符合条件的调用失败时重试。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_retry.py#L295"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

拦截工具调用，并在符合条件的调用失败时重试。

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
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], ToolMessage \| Command[Any]]` | 是 | 执行工具调用的可调用对象，可以多次调用。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

最终结果，为 `ToolMessage` 或 `Command`。

## 异常 {#raises}

- `Exception`：不符合 `retry_on` 条件的异常会立即重新抛出，不交给 `on_failure` 处理。
- `RuntimeError`：重试循环结束却没有返回结果时抛出。正常情况下不会发生。

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
