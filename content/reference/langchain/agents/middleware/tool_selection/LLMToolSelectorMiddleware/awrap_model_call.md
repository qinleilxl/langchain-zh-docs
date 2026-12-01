---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/tool_selection/LLMToolSelectorMiddleware/awrap_model_call"
title: "awrap_model_call"
qualifiedName: "langchain.agents.middleware.tool_selection.LLMToolSelectorMiddleware.awrap_model_call"
descriptionZh: "通过大语言模型筛选工具，再调用处理程序发起模型请求。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/tool_selection.py#L442"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过大语言模型筛选工具，再调用处理程序发起模型请求。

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

模型调用的结果。

## 异常 {#raises}

- `ValueError`：如果 `on_parsing_failure == "error"`（默认值），且选择模型在 `max_retries` 次重试后仍返回格式错误的响应，则抛出此异常。
