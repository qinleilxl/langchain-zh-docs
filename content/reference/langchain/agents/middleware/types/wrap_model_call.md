---
source: https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_model_call
title: wrap_model_call
kind: function
descriptionZh: 将函数转换为包装模型调用的中间件，方便修改请求、处理异常或加工响应。
qualifiedName: langchain.agents.middleware.types.wrap_model_call
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L1866
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
wrap_model_call(
    func: _CallableReturningModelResponse[ContextT, ResponseT] | None = None,
    *,
    state_schema: type[StateT] | None = None,
    tools: list[BaseTool] | None = None,
    name: str | None = None,
) -> (
    Callable[[_CallableReturningModelResponse[ContextT, ResponseT]], AgentMiddleware[StateT, ContextT]]
    | AgentMiddleware[StateT, ContextT]
)
```

## 参数 {#parameters}

### `func` {#func}

默认 `None`。被包装的函数接收 `(request, handler)`。请求中包含当前状态和运行上下文。调用 `handler(request)` 会继续执行调用链；钩子可改写请求、处理异常或改写返回响应。通常返回 `ModelResponse` 或 `AIMessage`；若还需更新图状态，可使用 [`ExtendedModelResponse`](https://reference.langchain.com/python/langchain/agents/middleware/types/ExtendedModelResponse)。异步钩子需等待异步的 `handler`。

### `state_schema` {#state_schema}

默认 `None`，即使用 `AgentState`。需要中间件的自定义字段时可以显式指定。

### `tools` {#tools}

默认 `None`。可指定随该中间件注册的额外工具。

### `name` {#name}

默认 `None`，采用被包装函数的名称。

## 返回值 {#returns}

直接传 `func` 返回 `AgentMiddleware` 实例；不传则返回装饰器。

## 示例 {#examples}

```python
from langchain.agents import create_agent
from langchain.agents.middleware import wrap_model_call

@wrap_model_call
def log_message_count(request, handler):
    print(f"准备处理 {len(request.messages)} 条消息")
    return handler(request)

agent = create_agent("openai:gpt-5.5", middleware=[log_message_count])
```
