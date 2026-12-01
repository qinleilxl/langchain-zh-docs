---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/pii/PIIMiddleware/abefore_model"
title: "abefore_model"
qualifiedName: "langchain.agents.middleware.pii.PIIMiddleware.abefore_model"
descriptionZh: "在调用模型前异步检查用户消息和工具结果中的 PII。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/pii.py#L800"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在调用模型前异步检查用户消息和工具结果中的 PII。

## 签名 {#signature}

```python
async def abefore_model(
    self,
    state: AgentState[Any],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `AgentState[Any]` | 是 | 当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | LangGraph 运行时。 |

## 返回值 {#returns}

`dict[str, Any] | None`

根据策略处理 PII 后的状态更新；未检测到 PII 时返回 `None`。

## 异常 {#raises}

- `PIIDetectionError`：检测到 PII 且策略为 `'block'` 时抛出。
