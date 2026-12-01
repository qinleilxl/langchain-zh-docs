---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_model_call"
title: "wrap_model_call"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.wrap_model_call"
descriptionZh: "通过处理回调拦截并控制模型调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L505"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过处理回调拦截并控制模型调用。

对应的异步版本是 `awrap_model_call`。

处理回调执行模型请求并返回 `ModelResponse`。中间件可以多次调用它以重试，也可跳过调用直接返回，或修改请求和响应。组合多层中间件时，列表中的第一项在最外层。

## 签名 {#signature}

```python
def wrap_model_call(
    self,
    request: ModelRequest[ContextT],
    handler: Callable[[ModelRequest[ContextT]], ModelResponse[ResponseT]],
) -> ModelResponse[ResponseT] | AIMessage | ExtendedModelResponse[ResponseT]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 要执行的模型请求，包含状态和运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], ModelResponse[ResponseT]]` | 是 | 执行模型请求并返回 `ModelResponse` 的回调。可多次调用以实现重试，也可以跳过它直接返回。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage | ExtendedModelResponse[ResponseT]`

模型调用的结果。

## 示例 {#examples}

<details>
<summary>出错时重试</summary>

```python
def wrap_model_call(self, request, handler):
    for attempt in range(3):
        try:
            return handler(request)
        except Exception:
            if attempt == 2:
                raise
```

</details>

<details>
<summary>改写响应</summary>

```python
def wrap_model_call(self, request, handler):
    response = handler(request)
    ai_msg = response.result[0]
    return ModelResponse(
        result=[AIMessage(content=f"[{ai_msg.content}]")],
        structured_response=response.structured_response,
    )
```

</details>

<details>
<summary>出错时回退</summary>

```python
def wrap_model_call(self, request, handler):
    try:
        return handler(request)
    except Exception:
        return ModelResponse(result=[AIMessage(content="Service unavailable")])
```

</details>

<details>
<summary>使用缓存直接返回</summary>

```python
def wrap_model_call(self, request, handler):
    if cached := get_cache(request):
        return cached  # Short-circuit with cached result
    response = handler(request)
    save_cache(request, response)
    return response
```

</details>

<details>
<summary>直接返回 <code>AIMessage</code>（自动转换）</summary>

```python
def wrap_model_call(self, request, handler):
    response = handler(request)
    # Can return AIMessage directly for simple cases
    return AIMessage(content="Simplified response")
```

</details>

## 相关指南 {#related-docs}

- [使用任务交接构建客户支持应用](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support)
- [CopilotKit](https://docs.langchain.com/oss/python/langchain/frontend/integrations/copilotkit)
- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [任务交接](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs)
- [模型](https://docs.langchain.com/oss/python/langchain/models)
