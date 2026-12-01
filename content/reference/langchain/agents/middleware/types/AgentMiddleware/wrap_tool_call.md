---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call"
title: "wrap_tool_call"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.wrap_tool_call"
descriptionZh: "拦截工具调用，以便重试、监控或修改调用。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L676"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

拦截工具调用，以便重试、监控或修改调用。

对应的异步版本是 `awrap_tool_call`。

多层中间件会自动组合，列表中先定义的中间件在最外层。

除非在 `ToolNode` 上配置了 `handle_tool_errors`，否则异常会向外传播。

## 签名 {#signature}

```python
def wrap_tool_call(
    self,
    request: ToolCallRequest,
    handler: Callable[[ToolCallRequest], ToolMessage | Command[Any]],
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
| <span id="handler"></span>`handler` | `Callable[[ToolCallRequest], ToolMessage \| Command[Any]]` | 是 | 执行工具的可调用对象（`Callable`），可多次调用。 |

## 返回值 {#returns}

`ToolMessage | Command[Any]`

最终结果，为 `ToolMessage` 或 `Command`。

## 示例 {#examples}

<details>
<summary>执行前修改请求</summary>

```python
def wrap_tool_call(self, request, handler):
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
<summary>出错时重试（多次调用处理回调）</summary>

```python
def wrap_tool_call(self, request, handler):
    for attempt in range(3):
        try:
            result = handler(request)
            if is_valid(result):
                return result
        except Exception:
            if attempt == 2:
                raise
    return result
```

</details>

<details>
<summary>根据响应决定是否重试</summary>

```python
def wrap_tool_call(self, request, handler):
    for attempt in range(3):
        result = handler(request)
        if isinstance(result, ToolMessage) and result.status != "error":
            return result
        if attempt < 2:
            continue
        return result
```

</details>

## 相关指南 {#related-docs}

- [为 Managed Deep Agents 添加自定义中间件](https://docs.langchain.com/langsmith/managed-deep-agents-middleware)
- [Managed Deep Agents](https://docs.langchain.com/langsmith/managed-deep-agents-overview)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/python/migrate/langchain-v1)
