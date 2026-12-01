---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.HumanInTheLoopMiddleware.wrap_tool_call"
descriptionZh: "在经过审查者编辑的工具调用结果前添加说明，告诉模型调用已被编辑。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L981"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在经过审查者编辑的工具调用结果前添加说明，告诉模型调用已被编辑。

在 `per_call` 模式下，也在此处触发中断。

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
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 正在执行的工具调用请求。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], ToolMessage \| Command[Any]]` | 是 | 执行工具的可调用对象。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

工具执行结果。如果审查者编辑了调用，会在结果前加上一条说明。

## 异常 {#raises}

- `ValidationError`：在 `per_call` 模式下，审查者的回答不符合工具调用的 `response_schema` 时抛出。此时不会保存回答，可以重新作答。
- `ValueError`：在 `per_call` 模式下，需要审核的工具调用没有 ID 时抛出。

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
