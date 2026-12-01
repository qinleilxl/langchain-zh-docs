---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_retry/ModelRetryMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.model_retry.ModelRetryMiddleware.awrap_model_call"
descriptionZh: "拦截异步模型调用，并按重试策略处理调用失败。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_retry.py#L275"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

拦截异步模型调用，并按重试策略处理调用失败。

## 签名 {#signature}

```python
async def awrap_model_call(
    self,
    request: ModelRequest[ContextT],
    handler: Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]],
) -> ModelResponse[ResponseT] | AIMessage:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 模型请求，包含模型、消息、状态和运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]]` | 是 | 执行模型调用并返回 `ModelResponse` 的异步可调用对象。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage`

最终结果，为 `ModelResponse` 或 `AIMessage`。

## 异常 {#raises}

- `Exception`：不符合 `retry_on` 条件的异常会立即重新抛出，不交给 `on_failure` 处理。
- `RuntimeError`：重试循环结束却没有返回结果时抛出。正常情况下不会发生。
