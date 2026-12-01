---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_fallback/ModelFallbackMiddleware/wrap_model_call"
title: "wrap_model_call"
qualifiedName: "langchain.agents.middleware.model_fallback.ModelFallbackMiddleware.wrap_model_call"
descriptionZh: "调用失败时，按顺序尝试备用模型。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_fallback.py#L390"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

调用失败时，按顺序尝试备用模型。

## 签名 {#signature}

```python
def wrap_model_call(
    self,
    request: ModelRequest[ContextT],
    handler: Callable[[ModelRequest[ContextT]], ModelResponse[ResponseT]],
) -> ModelResponse[ResponseT] | AIMessage:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 初始模型请求。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], ModelResponse[ResponseT]]` | 是 | 执行模型调用的回调。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage`

模型调用成功时返回的响应，包含模型生成的 `AIMessage`。

## 异常 {#raises}

- `Exception`：所有模型均失败时，重新抛出最后一个异常。

**说明：** 先执行初始请求；只有调用失败时才尝试备用模型。返回值实际来自 `handler`；按回调签名通常为 `ModelResponse`，其消息中包含模型生成的 `AIMessage`。用于图控制流的 `GraphBubbleUp` 会立即向外传播。

## 相关指南 {#related-docs}

- [使用任务交接构建客户支持应用](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [任务交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
