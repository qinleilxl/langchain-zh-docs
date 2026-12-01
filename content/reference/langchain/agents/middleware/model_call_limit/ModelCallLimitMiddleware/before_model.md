---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitMiddleware/before_model"
title: "before_model"
qualifiedName: "langchain.agents.middleware.model_call_limit.ModelCallLimitMiddleware.before_model"
descriptionZh: "在调用模型前检查调用上限。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_call_limit.py#L166"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在调用模型前检查调用上限。

## 签名 {#signature}

```python
def before_model(
    self,
    state: ModelCallLimitState[ResponseT],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `ModelCallLimitState[ResponseT]` | 是 | 包含调用计数的当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | LangGraph 运行时。 |

## 返回值 {#returns}

`dict[str, Any] | None`

超出上限且 `exit_behavior` 为 `'end'` 时，返回状态更新字典，将 `jump_to` 设为 `"end"`，并在 `messages` 中附上一条说明已超限的 `AIMessage`。未达到上限时返回 `None`。

## 异常 {#raises}

- `ModelCallLimitExceededError`：超出上限且 `exit_behavior` 为 `'error'` 时抛出。

**说明：** 上游说明把超限后的返回值称为 `Command`；这里以该版本的实现和签名为准，返回的是状态更新字典。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [Managed Deep Agents 运行时](https://docs.langchain.com/langsmith/managed-deep-agents-runtime)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
