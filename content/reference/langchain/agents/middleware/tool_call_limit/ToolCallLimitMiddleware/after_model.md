---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_call_limit/ToolCallLimitMiddleware/after_model"
title: "after_model"
qualifiedName: "langchain.agents.middleware.tool_call_limit.ToolCallLimitMiddleware.after_model"
descriptionZh: "在模型调用后增加工具调用计数并检查是否超限。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_call_limit.py#L325"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在模型调用后增加工具调用计数并检查是否超限。

## 签名 {#signature}

```python
def after_model(
    self,
    state: ToolCallLimitState[ResponseT],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `ToolCallLimitState[ResponseT]` | 是 | 当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | LangGraph 运行时。 |

## 返回值 {#returns}

`dict[str, Any] | None`

状态更新，包含递增后的工具调用计数。若超限且 `exit_behavior` 为 `'end'`，还会跳转到结束节点，为每个超限调用添加一条 `ToolMessage`，为其他待处理调用添加解释原因的 `ToolMessage`，并附上一条 AI 消息。

## 异常 {#raises}

- `ToolCallLimitExceededError`：超出上限且 `exit_behavior` 为 `'error'` 时抛出。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
