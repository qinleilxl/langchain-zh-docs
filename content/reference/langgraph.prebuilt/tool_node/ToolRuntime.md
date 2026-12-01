---
source: https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime
title: ToolRuntime
kind: class
descriptionZh: 工具执行器自动注入的运行时对象，可用于读取状态、上下文和当前工具调用信息。
qualifiedName: langgraph.prebuilt.tool_node.ToolRuntime
version: 1.1.1
codeSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/langgraph/prebuilt/tool_node.py#L1696
licenseSource: https://github.com/langchain-ai/langgraph/blob/5eb60aef6f3837a1fb632a8abc6cf8e8da81785b/libs/prebuilt/LICENSE
---

## 签名 {#signature}

```python
class ToolRuntime(_DirectlyInjectedToolArg, Generic[ContextT, StateT]):
    ...
```

## 用法 {#description}

在工具签名里声明 `runtime: ToolRuntime`，工具执行器会创建并传入该对象，无需额外声明 `Annotated`。LangChain 用户可以通过 `from langchain.tools import ToolRuntime` 导入。图节点和中间件中使用的 `langgraph.runtime.Runtime` 是不同类型；工具专用的 `ToolRuntime` 还包含 `state`、`config`、`tool_call_id` 等字段。

## 构造参数 {#member-__init__-0}

通常由工具执行器构造，而不是手动创建。以下为上游文档列出的签名；`tools` 使用独立的空列表作为默认值。

```python
ToolRuntime(
    state: StateT,
    context: ContextT,
    config: RunnableConfig,
    stream_writer: StreamWriter,
    tool_call_id: str | None,
    store: BaseStore | None,
    tools: list[BaseTool] = list(),
    execution_info: ExecutionInfo | None = None,
    server_info: ServerInfo | None = None,
)
```

## 属性 {#properties}

### `state` {#member-state-0}

当前图状态，类型由 `StateT` 表示。

### `context` {#member-context-1}

当前运行上下文，类型由 `ContextT` 表示。

### `config` {#member-config-2}

此次运行的 `RunnableConfig`。

### `stream_writer` {#member-stream_writer-3}

用于发送自定义流式数据的 `StreamWriter`，可像函数一样调用。

### `tool_call_id` {#member-tool_call_id-4}

当前工具调用的标识，类型为 `str | None`。

### `store` {#member-store-5}

运行所用的持久化存储，类型为 `BaseStore | None`。

### `tools` {#member-tools-6}

当前可用的 `BaseTool` 列表。

### `execution_info` {#member-execution_info-7}

执行元数据，类型为 `ExecutionInfo | None`。

### `server_info` {#member-server_info-8}

服务端信息，类型为 `ServerInfo | None`。

## 示例 {#examples}

```python
from langchain.tools import ToolRuntime, tool

@tool
def count_messages(runtime: ToolRuntime) -> int:
    """统计当前会话中的消息数量。"""
    return len(runtime.state.get("messages", []))
```

调用工具时不必提供 `runtime`，模型也不需要生成它。相关方法：[`emit_output_delta()`](https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolRuntime/emit_output_delta)。
