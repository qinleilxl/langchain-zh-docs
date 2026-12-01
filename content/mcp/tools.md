---
title: "Tools"
titleZh: "MCP 工具"
source: https://docs.langchain.com/oss/python/langchain/mcp/tools
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# MCP 工具

> 将 MCP 工具加载到 LangChain 智能体、控制执行，并处理服务器的结果与请求。

> [!NOTE]
>
> `langchain.mcp` 命名空间要求 `langchain[mcp]>=1.4.0`，目前处于 Beta 阶段。API 可能变化。

[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 连接 MCP 服务器和 LangChain 智能体：发现服务器公布的工具，并将它们适配成标准的 LangChain 工具。将 `list_tools()` 返回的工具传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) 即可，用法和其他 LangChain 工具相同。

本页介绍这一过程特有的操作：识别 MCP 工具、控制执行、处理输出，以及在服务器调用过程中需要用户输入时作出回应。发现工具并创建智能体的可运行示例见 [MCP 快速入门](https://docs.langchain.com/oss/python/langchain/mcp.md)。

## 在智能体中使用 MCP 工具 {#use-mcp-tools-in-an-agent}

使用 [`MCPAdapter.list_tools`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter/list_tools) 发现服务器的工具目录，再将返回的工具传给 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent)。对智能体来说，这些与其他 LangChain 工具一样：模型选择工具、LangChain 调用它，并将生成的 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 返回给模型。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter


async def run_agent(server) -> dict:
    # Discover the server's tools, then hand them to the agent like any other
    # LangChain tools. The tools hold the client, so the agent stays usable
    # for the life of the adapter context.
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-sonnet-5", tools)
        return await agent.ainvoke(
            {
                "messages": [
                    {"role": "user", "content": "What is the forecast for Oslo?"}
                ]
            }
        )
```

> [查看示例追踪记录](https://smith.langchain.com/public/d1f0e6b6-32e7-430e-a167-919f6427d4e2/r)
>
> 打开这个示例在 LangSmith 上的公开运行记录。

关于定义、绑定和使用 LangChain 工具的一般说明，请参阅[工具](https://docs.langchain.com/oss/python/langchain/tools.md)。如果需要连接多个 MCP 服务器以及各自带有命名空间的工具目录，请参阅[连接](https://docs.langchain.com/oss/python/langchain/mcp/connections.md#multiple-servers)。

## 处理工具输出 {#handle-tool-outputs}

MCP 工具结果会转换为 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 对象。其中包含模型可读取的内容、供应用使用的附加数据（artifact），以及表示成功或失败的状态。

### 多模态内容 {#multimodal-content}

适配器把模型可见的 MCP 内容转换为 LangChain [内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)。例如，工具返回一个含屏幕截图的 MCP 图像块时，模型收到的是 `image` 块。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter
from langchain.messages import ToolMessage


async def access_multimodal_tool_content(server) -> dict:
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-sonnet-5", tools)
        result = await agent.ainvoke(
            {"messages": [{"role": "user", "content": "Take a screenshot."}]}
        )

    # An MCP result arrives as LangChain content blocks. Image and file content
    # convert into standardized `image`/`file` blocks alongside `text`.
    for message in result["messages"]:
        if not isinstance(message, ToolMessage):
            continue
        for block in message.content_blocks:  # [!code highlight]
            if block["type"] == "text":  # [!code highlight]
                print(f"Text: {block['text']}")  # [!code highlight]
            elif block["type"] == "image":  # [!code highlight]
                preview = block.get("base64", "")[:20]  # [!code highlight]
                print(f"Image mime type: {block.get('mime_type')}")  # [!code highlight]
                print(f"Image base64: {preview}...")  # [!code highlight]

    return result
```

> [查看示例追踪记录](https://smith.langchain.com/public/e5bd94b5-4592-41c4-816b-265630c4af6d/r)
>
> 打开这个示例在 LangSmith 上的公开运行记录。

### 结构化内容 {#structured-content}

工具返回结构化内容时，适配器把它作为附加数据附到 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)，不会把它并入模型可见的文本。运行智能体后，从结果中的 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage) 实例读取 `artifact`：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter
from langchain.messages import ToolMessage


async def run_agent_structured(server) -> dict:
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-sonnet-5", tools)
        result = await agent.ainvoke(
            {"messages": [{"role": "user", "content": "Look up user 42."}]}
        )

    # The adapter sets `artifact` only when the tool returned structured
    # content, so a non-None artifact always carries `structured_content`.
    for message in result["messages"]:
        if isinstance(message, ToolMessage) and message.artifact is not None:
            structured = message.artifact["structured_content"]  # [!code highlight]
            print(f"Structured content: {structured}")  # [!code highlight]

    return result
```

> [查看示例追踪记录](https://smith.langchain.com/public/bc364aff-d6df-4849-99b2-c943fd21cf75/r)
>
> 打开这个示例在 LangSmith 上的公开运行记录。

附加数据是一个 `MCPToolArtifact`，其 `structured_content` 字段保存工具结果里的 `structuredContent`。如果工具未返回结构化内容，`artifact` 则为 `None`。

### 错误 {#errors}

MCP 工具结果带有 `isError` 标记。如果服务器报告 `isError=True`，适配器会将其转换为 `status="error"` 的 [`ToolMessage`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolMessage)，并附带服务器原始的错误消息，让智能体可以读取并纠正操作：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter
from langchain.messages import ToolMessage


async def divide_by_zero(server) -> dict:
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-sonnet-5", tools)
        result = await agent.ainvoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": "Use the divide tool to calculate 10 divided by 0.",
                    }
                ]
            }
        )

    # A server error (isError=True) reaches the model as a failed ToolMessage,
    # so the agent can read the server's own message and recover. Transport
    # failures still raise, because a model cannot act on those.
    for message in result["messages"]:
        if isinstance(message, ToolMessage) and message.status == "error":
            print(f"Tool reported: {message.text}")  # [!code highlight]

    return result
```

服务器报告的错误会作为失败的工具消息传给模型；传输或会话本身出现故障时，则会抛出异常。

## 工具元数据 {#tool-metadata}

各适配后的工具可以在 LangChain 工具元数据的 `mcp` 命名空间下携带 MCP 来源信息：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
tool.metadata
# {
#     "mcp": {
#         "tool": {
#             "annotations": {
#                 "destructive_hint": True,
#                 "read_only_hint": False,
#             },
#             "_meta": {"origin": "crm"},
#         },
#         "server": {
#             "name": "crm",
#             "version": "2.1.0",
#         },
#     },
# }
```

其中各嵌套字段均可省略。服务器可提供工具注解、`_meta`、服务器身份中的任意组合，也可一个都不提供。`annotations` 包含 `read_only_hint`、`destructive_hint` 等 MCP 提示；`_meta` 是服务器提供的不透明元数据；`server` 标识发布该工具的 MCP 实现。

读取可选元数据时，请防范字段缺失，让读取逻辑返回默认值而不是失败：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import BaseTool


def is_destructive(tool: BaseTool) -> bool:
    """Read the MCP destructive hint off the adapter's tool metadata."""
    # Chain `.get` with defaults so a tool missing any nested field returns
    # False rather than raising.
    annotations = (
        (tool.metadata or {}).get("mcp", {}).get("tool", {}).get("annotations", {})
    )
    return annotations.get("destructive_hint", False)
```

## 人工介入 {#human-in-the-loop}

可以通过读取服务端声明的注解决定何时要求审批，而不必将工具名写死。MCP 注解负责分类，LangChain 的人工介入（human-in-the-loop）中间件负责执行审批策略。

在发现工具时读取一次元数据中的破坏性提示，然后在人工介入配置中设置一个 `when` 判断函数。它会接收各项待执行的工具调用，并返回是否需要审批：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import HumanInTheLoopMiddleware
from langchain.agents.middleware.human_in_the_loop import InterruptOnConfig
from langchain.tools import BaseTool
from langchain.tools.tool_node import ToolCallRequest


def is_destructive(tool: BaseTool) -> bool:
    """Read the MCP destructive hint off the adapter's tool metadata."""
    annotations = (
        (tool.metadata or {}).get("mcp", {}).get("tool", {}).get("annotations", {})
    )
    return annotations.get("destructive_hint", False)


async def gate_destructive_tools(server):
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()

        # Read the destructive hint from metadata once, then let a callable
        # decide per call. One config covers whatever destructive tools a
        # server exposes, without hardcoding tool names.
        destructive = {tool.name for tool in tools if is_destructive(tool)}

        def needs_approval(request: ToolCallRequest) -> bool:
            return request.tool_call["name"] in destructive

        gate = InterruptOnConfig(
            allowed_decisions=["approve", "reject"], when=needs_approval
        )
        interrupt_on: dict[str, bool | InterruptOnConfig] = {
            tool.name: gate for tool in tools
        }
        return create_agent(
            "claude-sonnet-5",
            tools,
            middleware=[HumanInTheLoopMiddleware(interrupt_on=interrupt_on)],
            checkpointer=InMemorySaver(),
        )
```

智能体调用受判断函数控制的工具时，运行会暂停。批准后，工具调用才会执行；拒绝则跳过调用并告知模型：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph.types import Command

# Approve the pending destructive call and resume.
resumed = await agent.ainvoke(
    Command(resume={"decisions": [{"type": "approve"}]}), config
)
```

判断函数也可以检查工具调用参数，让安全输入直接执行，只在输入存在风险时暂停，例如 `delete_file` 调用指向受保护路径。

通过 `request.tool_call["args"]` 读取参数。

将元数据分类与参数检查结合，仅在工具的类型和输入表明确实需要时才要求审批。完整流程见[人工介入](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)。

## 工具执行期间的服务器请求 {#server-requests-during-tool-execution}

大多数工具可在中途不向客户端索取任何信息的情况下运行完毕。如果服务器需要输入，[`MCPAdapter`](https://reference.langchain.com/python/langchain/mcp/adapter/MCPAdapter) 会通过 LangGraph [`interrupt`](https://reference.langchain.com/python/langgraph/types/interrupt) 将[用户输入请求（elicitation）](https://modelcontextprotocol.io/specification/draft/client/elicitation)传给应用。

### 用户输入请求（elicitation） {#elicitation}

[用户输入请求（elicitation）](https://modelcontextprotocol.io/specification/draft/client/elicitation)让 MCP 服务器能在工具调用期间请求输入。适配器用 LangGraph 中断暂停运行。应用向用户展示请求，并用用户的回答恢复运行。如果通过 Agent Server 的 MCP 端点公开的智能体暂停，Agent Server 也会用这种方式请求输入。更多详情见[通过 MCP 进行人工介入](https://docs.langchain.com/langsmith/server-mcp-elicitation.md)。

给智能体配置[检查点保存器](https://docs.langchain.com/oss/python/langchain/short-term-memory.md)，并在调用和恢复运行时使用同一个 `thread_id`。

本例假设预订工具只询问一个日期，因此只暂停一次。以用户回答替换示例日期。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Any

from langchain.agents import create_agent
from langchain.mcp import MCPAdapter
from langgraph.checkpoint.memory import InMemorySaver
from langgraph.types import Command


async def book_with_elicitation(server) -> dict:
    # Elicitation is handled automatically: when a server needs input mid-call,
    # the adapter surfaces the question as a LangGraph `interrupt()`, so the
    # person already reviewing the agent's work answers it and the run resumes.
    async with MCPAdapter(server) as adapter:
        tools = await adapter.list_tools()

        # Resuming a paused run needs persistence, so the interrupted run has
        # somewhere to wait.
        agent = create_agent("claude-sonnet-5", tools, checkpointer=InMemorySaver())
        config: Any = {"configurable": {"thread_id": "booking-1"}}

        paused = await agent.ainvoke(
            {"messages": [{"role": "user", "content": "Book a table for 4."}]}, config
        )
        [interrupt] = paused["__interrupt__"]
        [question] = interrupt.value["requests"]

        # Answers are keyed by the server's own request key, so nothing has to
        # be tracked across the pause. `decline` or `cancel` would refuse.
        answer = {"action": "accept", "content": {"date": "2026-09-14"}}
        return await agent.ainvoke(
            Command(resume={"responses": {question["key"]: answer}}), config
        )
```

默认启用用户输入请求。适配器会公布此能力并处理暂停与恢复的流程。如果预先构建的客户端已经有自己的输入请求处理器，则使用原处理器，不作覆盖。

通过 `Command(resume={"responses": {key: answer}})` 恢复运行。中断载荷和回答的类型见 `langchain.mcp.elicitation`。

> [!NOTE]
>
> 恢复时会从头重新运行工具。服务器请求输入之前执行过的操作可能再次发生，所以应让这些操作可安全重试，不会重复造成副作用。

每个回答使用以下操作之一：

* **`accept`**：提供符合请求模式的表单 `content`，或在不提供 `content` 的情况下确认已完成 URL 交互。
* **`decline`**：拒绝提供所请求的信息。
* **`cancel`**：表示用户取消了交互。

适配器会将回答转发到服务器，由服务器决定如何完成工具调用。

只有用户输入请求可用这种方式回答。如果服务器转而请求[采样（sampling）](https://modelcontextprotocol.io/specification/2025-06-18/client/sampling)或[根目录（roots）](https://modelcontextprotocol.io/specification/2025-06-18/client/roots)，将抛出异常，因为新版无会话协议没有用于这些请求的实时反向通道。详见[采样和根目录](https://docs.langchain.com/oss/python/migrate/langchain-mcp-adapters.md#sampling-and-roots)。

> [!NOTE]
>
> 通过中断处理用户输入请求，适用于以 `InputRequiredResult` 返回请求的服务器。如果服务器只通过旧版握手建立的会话推送输入请求，就无法以此方式回答。

## 另请参阅 {#see-also}

* [内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)

* [工具](https://docs.langchain.com/oss/python/langchain/tools.md)

* [人工介入](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md)

* [FastMCP 工具调用](https://gofastmcp.com/clients/tools)

* [FastMCP 客户端输入请求](https://gofastmcp.com/clients/elicitation)

* [FastMCP 服务器输入请求](https://gofastmcp.com/servers/elicitation)

* [MCP 用户输入请求规范](https://modelcontextprotocol.io/specification/draft/client/elicitation)

* [MCP 工具注解](https://modelcontextprotocol.io/specification/draft/server/tools)

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你使用的智能体，实时获得答案。

[在 GitHub 编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/mcp/tools.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
