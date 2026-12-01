---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call"
title: "awrap_tool_call"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.awrap_tool_call"
descriptionZh: "通过处理回调拦截并控制异步工具调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L758"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过处理回调拦截并控制异步工具调用。

处理回调执行工具调用并返回 `ToolMessage` 或 `Command`。中间件可以多次调用该回调以实现重试，也可跳过回调直接返回，或修改请求和响应。组合多层中间件时，列表中的第一项在最外层。

## 签名 {#signature}

```python
async def awrap_tool_call(
    self,
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], Awaitable[ToolMessage | Command[Any]]],
) -> ToolMessage | Command[Any]:
    ...
```

## 说明 {#description}

可以多次调用处理回调（`Callable`）以实现重试。

每次调用处理回调都独立运行，不保留跨调用状态。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="request"></span>`request` | `ToolCallRequest` | 是 | 工具调用请求，包含调用字典（`dict`）、`BaseTool`、状态和运行时对象。通过 `request.state` 读取状态，通过 `request.runtime` 访问运行时对象。 |
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], Awaitable[ToolMessage \| Command[Any]]]` | 是 | 执行工具并返回 `ToolMessage` 或 `Command` 的异步可调用对象。可以多次调用以实现重试，也可以跳过它直接返回。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

最终结果，为 `ToolMessage` 或 `Command`。

## 示例 {#examples}

<details>
<summary>异步调用出错时重试</summary>

```python
async def awrap_tool_call(self, request, handler):
    for attempt in range(3):
        try:
            result = await handler(request)
            if is_valid(result):
                return result
        except Exception:
            if attempt == 2:
                raise
    return result
```

```python
async def awrap_tool_call(self, request, handler):
    if cached := await get_cache_async(request):
        return ToolMessage(content=cached, tool_call_id=request.tool_call["id"])
    result = await handler(request)
    await save_cache_async(request, result)
    return result
```

</details>
