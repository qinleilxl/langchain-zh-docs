---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.awrap_model_call"
descriptionZh: "通过处理回调拦截并控制异步模型调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L600"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过处理回调拦截并控制异步模型调用。

处理回调负责执行模型请求并返回 `ModelResponse`。

中间件可以多次调用处理回调来重试，也可跳过回调直接返回，或修改请求和响应。组合多层中间件时，列表中的第一项在最外层。

## 签名 {#signature}

```python
async def awrap_model_call(
    self,
    request: ModelRequest[ContextT],
    handler: Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]],
) -> ModelResponse[ResponseT] | AIMessage | ExtendedModelResponse[ResponseT]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 要执行的模型请求，包含状态和运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]]` | 是 | 执行模型请求并返回 `ModelResponse` 的异步回调。可多次调用以实现重试，也可以跳过它直接返回。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage | ExtendedModelResponse[ResponseT]`

模型调用的结果。

## 示例 {#examples}

<details>
<summary>出错时重试</summary>

```python
async def awrap_model_call(self, request, handler):
    for attempt in range(3):
        try:
            return await handler(request)
        except Exception:
            if attempt == 2:
                raise
```

</details>
