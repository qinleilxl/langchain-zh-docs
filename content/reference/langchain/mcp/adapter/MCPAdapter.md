---
source: https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter
title: MCPAdapter
kind: class
descriptionZh: 通过 FastMCP 连接 MCP 服务，并把服务提供的工具转换为 LangChain 异步工具。
qualifiedName: langchain.mcp.adapter.MCPAdapter
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/mcp/adapter.py#L124
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
MCPAdapter(target: MCPAdapterTarget)
```

## 参数 {#parameters}

### `target` {#target}

类型为 `MCPAdapterTarget`，必填。由 `fastmcp.Client` 确定连接方式。可以传入 HTTP(S) URL、显式指定的本地脚本或传输对象、进程内服务、已有的 FastMCP 客户端等。

字符串目标只能是 `http://` 或 `https://` URL。FastMCP 会先尝试把字符串识别为本地路径，某些匹配到的脚本可能作为子进程运行；因此本类拒绝以字符串选择本地执行。如果需要连接自己信任的本地服务，请显式使用 `Path`、FastMCP 传输对象或 `MCPConfig`。

## 工作方式 {#description}

适配器把协议协商和连接管理交给 FastMCP。转换后的工具可以传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。如果服务器在工具调用期间发出补充输入请求（elicitation），默认行为是使用 LangGraph 的 `interrupt()` 暂停，收到人工答复后再恢复。服务器不提问时不会进入这套处理流程。

传入已有的 `Client` 或 `ClientGroup` 时，适配器会保留已设置的 elicitation 处理器。没有处理器时，适配器会先克隆客户端，再在克隆上配置，原对象不受修改。

## 构造方法 {#member-__init__-0}

```python
__init__(self, target: MCPAdapterTarget) -> None
```

## 属性 {#properties}

### `client` {#member-client-0}

适配器使用的 FastMCP 客户端对象。

## 方法 {#methods}

### `list_tools()` {#member-list_tools-0}

异步发现并转换 MCP 工具。详见 [方法参考](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter/list_tools)。

## 示例 {#examples}

把示例 URL 换成你使用的 MCP 服务。智能体采用异步调用，并需要相应聊天模型集成和凭据。

```python
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter

async def run_agent(question: str):
    async with MCPAdapter("https://example.com/mcp") as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("anthropic:claude-sonnet-4-5-20250929", tools=tools)
        return await agent.ainvoke(
            {"messages": [{"role": "user", "content": question}]}
        )
```
