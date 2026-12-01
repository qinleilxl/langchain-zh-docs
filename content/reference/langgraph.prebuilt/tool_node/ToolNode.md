---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode
title: ToolNode
kind: class
descriptionZh: 在 LangGraph 工作流中执行工具调用的节点。
qualifiedName: langgraph.prebuilt.tool_node.ToolNode
version: 1.1.2
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/langgraph/prebuilt/tool_node.py#L630
status: translated
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/prebuilt/LICENSE
---

在 LangGraph 工作流中执行工具的节点。

支持函数调用、状态注入、持久化存储和控制流，并负责并行执行与错误处理。

当自定义工作流需要精细控制工具执行时，可以使用 `ToolNode`，例如实现定制路由、特殊错误处理或非标准的智能体架构。

标准的 ReAct 智能体可以直接用 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。它在内部使用 `ToolNode`，并为智能体循环、条件路由和错误处理提供默认设置。

## 签名 {#signature}

```python
ToolNode(
    self,
    tools: Sequence[BaseTool | Callable],
    *,
    name: str = 'tools',
    tags: list[str] | None = None,
    handle_tool_errors: bool | str | Callable[..., str] | type[Exception] | tuple[type[Exception], ...] = _default_handle_tool_errors,
    messages_key: str = 'messages',
    wrap_tool_call: ToolCallWrapper | None = None,
    awrap_tool_call: AsyncToolCallWrapper | None = None,
)
```

## 说明 {#description}

**输入格式：**

1. **图状态**：`messages` 键保存消息列表。
    - 智能体工作流常用的表示方式。
    - 可以通过 `messages_key` 参数自定义消息键。

2. **消息列表**：`[AIMessage(..., tool_calls=[...])]`
    - 列表中的最后一条 `AIMessage` 含有工具调用。

3. **直接传入工具调用**：`[{"name": "tool", "args": {...}, "id": "1", "type": "tool_call"}]`
    - 跳过消息解析，直接执行工具。
    - 适用于代码主动发起的工具调用和测试。

**输出格式：**

输出格式取决于输入类型和工具行为。

**普通工具：**

- 输入为字典时，输出 `{"messages": [ToolMessage(...)]}`。
- 输入为列表时，输出 `[ToolMessage(...)]`。

**返回命令的工具：**

- 返回 `[Command(...)]`，或返回命令与普通工具输出混合的列表。
- `Command` 可以更新状态、触发节点跳转或发送消息。

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `tools` | `Sequence[BaseTool \| Callable]` | 是 | 此节点可以调用的一组工具。支持两种形式：`BaseTool` 实例（包含输入结构和元数据）；普通函数（自动推断输入结构并转换为工具）。 |
| `name` | `str` | 否 | 节点在图中的名称，用于调试和可视化（默认值：`'tools'`）。 |
| `tags` | `list[str] \| None` | 否 | 可选的节点元数据标签，用于筛选和归类（默认值：`None`）。 |
| `handle_tool_errors` | `bool \| str \| Callable[..., str] \| type[Exception] \| tuple[type[Exception], ...]` | 否 | 设置执行工具时如何处理错误。`True`：捕获所有错误，返回按默认模板生成、包含异常详情的 `ToolMessage`；`str`：捕获所有错误，以该字符串作为 `ToolMessage` 的错误内容；`type[Exception]`：只捕获指定类型的异常并返回默认错误消息；`tuple[type[Exception], ...]`：只捕获指定的一组异常并返回相应默认错误消息；`Callable[..., str]`：按函数签名匹配异常，将异常传入后使用返回的字符串；`False`：关闭错误处理，让异常向外传播。默认处理函数会捕获模型传入无效参数引发的工具调用错误，并给出说明；工具执行错误会重新抛出（默认值：`_default_handle_tool_errors`）。 |
| `messages_key` | `str` | 否 | 状态字典中存放消息列表的键。输出的 `ToolMessage` 也写入同一个键。这样可以使用消息字段名称不同的自定义状态结构（默认值：`'messages'`）。 |

## 继承 {#extends}

- `RunnableCallable`

## 构造函数 {#constructors}

```python
__init__(
    self,
    tools: Sequence[BaseTool | Callable],
    *,
    name: str = 'tools',
    tags: list[str] | None = None,
    handle_tool_errors: bool | str | Callable[..., str] | type[Exception] | tuple[type[Exception], ...] = _default_handle_tool_errors,
    messages_key: str = 'messages',
    wrap_tool_call: ToolCallWrapper | None = None,
    awrap_tool_call: AsyncToolCallWrapper | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `tools` | `Sequence[BaseTool \| Callable]` |
| `name` | `str` |
| `tags` | `list[str] \| None` |
| `handle_tool_errors` | `bool \| str \| Callable[..., str] \| type[Exception] \| tuple[type[Exception], ...]` |
| `messages_key` | `str` |
| `wrap_tool_call` | `ToolCallWrapper \| None` |
| `awrap_tool_call` | `AsyncToolCallWrapper \| None` |


## 属性 {#properties}

- `name`
- `tools_by_name`
