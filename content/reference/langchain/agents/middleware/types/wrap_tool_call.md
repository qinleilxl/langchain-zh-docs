---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.types.wrap_tool_call"
descriptionZh: "由函数创建带 `wrap_tool_call` 钩子的中间件。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L2039"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

由函数创建带 `wrap_tool_call` 钩子的中间件。

对应的异步版本是 `awrap_tool_call`。

将接收处理回调的函数转换成中间件，以拦截工具调用、实现重试、监控执行和修改响应。

## 签名 {#signature}

```python
def wrap_tool_call(
    func: _CallableReturningToolResponse | None = None,
    *,
    state_schema: type[StateT] | None = None,
    tools: list[BaseTool] | None = None,
    name: str | None = None,
) -> Callable[[_CallableReturningToolResponse], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="func"></span>`func` | `_CallableReturningToolResponse \| None` | 否 | 接收 `request` 和 `handler` 的同步或异步函数，通过 `handler(request)` 执行工具，并返回最终的 `ToolMessage` 或 `Command`。默认值：`None`。 |
| <span id="state_schema"></span>`state_schema` | `type[StateT] \| None` | 否 | 可选的自定义状态模式类型。未指定时使用默认的 `AgentState`。默认值：`None`。 |
| <span id="tools"></span>`tools` | `list[BaseTool] \| None` | 否 | 由该中间件注册的附加工具。默认值：`None`。 |
| <span id="name"></span>`name` | `str \| None` | 否 | 中间件类名，默认采用函数名。默认值：`None`。 |

## 返回值 {#returns}

`Callable[[_CallableReturningToolResponse], AgentMiddleware[StateT, ContextT]] | AgentMiddleware[StateT, ContextT]`

传入函数时返回 `AgentMiddleware` 实例，否则返回装饰器。

## 示例 {#examples}

<details>
<summary>重试逻辑</summary>

```python
@wrap_tool_call
def retry_on_error(request, handler):
    max_retries = 3
    for attempt in range(max_retries):
        try:
            return handler(request)
        except Exception:
            if attempt == max_retries - 1:
                raise
```

</details>

<details>
<summary>异步重试逻辑</summary>

```python
@wrap_tool_call
async def async_retry(request, handler):
    for attempt in range(3):
        try:
            return await handler(request)
        except Exception:
            if attempt == 2:
                raise
```

</details>

<details>
<summary>修改请求</summary>

```python
@wrap_tool_call
def modify_args(request, handler):
    modified_call = {
        **request.tool_call,
        "args": {
            **request.tool_call["args"],
            "value": request.tool_call["args"]["value"] * 2,
        },
    }
    request = request.override(tool_call=modified_call)
    return handler(request)
```

</details>

<details>
<summary>直接返回缓存结果</summary>

```python
@wrap_tool_call
def with_cache(request, handler):
    if cached := get_cache(request):
        return ToolMessage(content=cached, tool_call_id=request.tool_call["id"])
    result = handler(request)
    save_cache(request, result)
    return result
```

</details>

<details>
<summary>使用自定义状态模式</summary>

如果中间件需要读写默认智能体状态之外的字段，请使用自定义状态模式。

```python
@wrap_tool_call(state_schema=MyCustomState)
def custom_wrap_tool_call(request, handler):
    return handler(request)
```

</details>

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
