---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/provider_tool_search/ProviderToolSearchMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.provider_tool_search.ProviderToolSearchMiddleware.awrap_model_call"
descriptionZh: "异步调用模型前，先将指定工具设为延迟加载。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/provider_tool_search.py#L177"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

异步调用模型前，先将指定工具设为延迟加载。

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
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 要执行的模型请求。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]]` | 是 | 执行模型请求的回调。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage`

模型调用的结果。

## 异常 {#raises}

- `ValueError`：如果 `searchable_tools` 引用了未绑定到模型的工具，或需要延迟加载工具却无法识别模型的提供商，或该提供商不支持服务端工具搜索，则抛出此异常。
