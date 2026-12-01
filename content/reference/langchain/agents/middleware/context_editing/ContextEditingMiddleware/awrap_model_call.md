---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/context_editing/ContextEditingMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.context_editing.ContextEditingMiddleware.awrap_model_call"
descriptionZh: "在通过处理程序调用模型前先编辑上下文。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/context_editing.py#L276"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在通过处理程序调用模型前先编辑上下文。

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
| <span id="request"></span>`request` | `ModelRequest[ContextT]` | 是 | 要执行的模型请求，包含状态和运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ModelRequest[ContextT]], Awaitable[ModelResponse[ResponseT]]]` | 是 | 执行模型请求并返回 `ModelResponse` 的回调；异步钩子会等待该回调完成。 |

## 返回值 {#returns}

`ModelResponse[ResponseT] | AIMessage`

使用可能已编辑过的消息调用处理程序后得到的结果。
