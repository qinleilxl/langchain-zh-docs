---
title: "Quickstart"
titleZh: "快速入门"
source: "https://docs.langchain.com/oss/python/langgraph/quickstart"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找全部页面。

# 快速入门

本指南演示如何用 LangGraph 图 API 构建一个计算器智能体。

已经有可运行的智能体，想部署它？请参阅 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)。

> [!TIP]
>
> **在用 AI 编程助手吗？**
>
> * 安装 [LangChain 文档 MCP 服务器](https://docs.langchain.com/use-these-docs.md)，让你的智能体能够查阅最新的 LangChain 文档和示例。
>
>   接入 LangChain 文档 MCP 服务器
>
>   将两个 LangChain 文档 MCP 服务器都接入我的编程智能体，使它可以查阅最新的 LangChain、LangGraph 和 LangSmith 文档及 API 参考。
>
>   要添加的服务器：
>
>   * `docs-langchain`：[https://docs.langchain.com/mcp](https://docs.langchain.com/mcp)
>   * `reference-langchain`：[https://reference.langchain.com/mcp](https://reference.langchain.com/mcp)
>
>   识别我正在使用的智能体或编辑器，例如 Claude Code、Cursor、Codex CLI、Claude Desktop、Deep Agents Code、VS Code、Antigravity 或其他兼容 MCP 的客户端。按[官方配置指南](https://docs.langchain.com/use-these-docs.md)中针对该客户端的步骤操作：
>
>   * Claude Code：分别对每个服务器运行 `claude mcp add --transport http`。默认配置在当前项目中，仅在我要求全局访问时使用 `--scope user`。
>   * Codex CLI：分别对每个服务器 URL 运行 `codex mcp add`。
>   * Cursor、Deep Agents Code、VS Code 或 Antigravity：按指南为该客户端列出的字段名称，将两项配置合并到 MCP 设置 JSON 中。
>   * Claude Desktop：在 Settings（设置）> Connectors（连接器）下添加两个 URL。
>
>   不要猜测其他 MCP URL。配置完成后，确认两个服务器都已列出且可以连接。
> * 安装 [LangChain Skills](https://github.com/langchain-ai/langchain-skills)，让智能体更好地处理 LangChain 生态中的任务。
>
>   安装 LangChain Skills
>
>   为我的编程智能体安装 LangChain Skills，使它更好地处理 LangChain、LangGraph 和 Deep Agents 相关任务。
>
>   使用 [LangChain Skills 仓库](https://github.com/langchain-ai/langchain-skills)提供的 Agent Skills 安装器：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes
>   ```
>
>   如果我要求全局安装，则使用：
>
>   ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
>   npx skills add langchain-ai/langchain-skills --skill '*' --yes --global
>   ```
>
>   识别我使用的智能体或编辑器。如果我使用 Claude Code 并更偏好插件安装方式，就按仓库 README 的市场安装步骤操作：先执行 `/plugin marketplace add`，再执行 `/plugin install`。不要猜测其他技能包名或安装 URL。安装完成后，确认智能体可以使用这些技能。

## 开始前的准备 {#prerequisites}

开始之前，先准备一家模型服务商的 API 密钥，例如 Gemini、Anthropic 或 OpenAI。
可用服务商列表见[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)。

如果使用 [LangSmith Gateway](https://docs.langchain.com/langsmith/llm-gateway.md)，你可以[使用自己的服务商密钥](https://docs.langchain.com/langsmith/llm-gateway-quickstart.md)，也可以借助 [Gateway Credits](https://docs.langchain.com/langsmith/llm-gateway-credits.md) 在没有服务商密钥时访问模型。

## 环境配置 {#setup}

安装 `langgraph`、`langchain` 和 `langchain-anthropic`：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U langgraph langchain langchain-anthropic
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langgraph langchain langchain-anthropic
```

本示例使用 Anthropic。在终端或 `.env` 文件中设置 API 密钥：

```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export ANTHROPIC_API_KEY="your-api-key"
```

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
ANTHROPIC_API_KEY=your-api-key
```

如果改用其他服务商，请参阅[聊天模型集成](https://docs.langchain.com/oss/python/integrations/chat.md)，并相应调整下文的模型初始化代码。

## 构建智能体 {#build-the-agent}

模型可以发起工具调用。处理工具结果后，智能体会再次调用模型，直到模型给出最终回答。

新建一个文件，按顺序把每步的代码追加到上一步代码后面。

相关概念见[图 API 概览](https://docs.langchain.com/oss/python/langgraph/graph-api.md)。

> [accordion] 让编程助手构建图 API 计算器智能体
>
> 按照 LangGraph 快速入门，在当前工作目录用图 API 构建计算器智能体。
>
> **第 1 步：阅读指南**
>
> 判断这个项目使用 Python，还是 TypeScript/JavaScript。获取并遵循对应页面，以页面上的软件包名称、模型标识和代码为准：
>
> * Python：[快速入门](https://docs.langchain.com/oss/python/langgraph/quickstart.md)
> * TypeScript：[快速入门](https://docs.langchain.com/oss/javascript/langgraph/quickstart.md)
>
> **第 2 步：安装依赖**
>
> 使用项目现有的包管理器，安装快速入门所需的软件包。
>
> **第 3 步：配置模型凭据**
>
> 本指南默认使用 Anthropic。先检查 `ANTHROPIC_API_KEY` 是否已设置。如果没有，请用户创建密钥并在终端或 `.env` 文件中配置，然后等待用户确认。不要编造、硬编码或提交 API 密钥。如果用户想改用集成文档中的其他聊天模型服务商，请在确认后相应修改示例。
>
> **第 4 步：实现计算器智能体**
>
> 按指南定义工具和模型，再使用图 API 定义状态、节点和边，最后编译图。
>
> **第 5 步：可选的 LangSmith 追踪**
>
> 询问用户是否需要追踪。如果需要，请用户自行设置 `LANGSMITH_TRACING=true` 和 `LANGSMITH_API_KEY`。不要编造 LangSmith 密钥。
>
> **第 6 步：运行智能体**
>
> 用指南中的示例算术问题调用智能体，并打印最终结果。
>
> **规则**
>
> * 把工作限定在本快速入门的范围内。除非用户要求，否则不要添加部署、评估或无关框架。
> * 优先采用指南中展示的结构，不要另造一套智能体模式。
> * 如果密钥、服务商选择或项目约定不明确，先询问，不要猜测。

## 1. 定义工具和模型 {#1-define-tools-and-model}

本例使用 Claude Sonnet 模型，定义加法、乘法和除法工具。

为智能体新建一个文件（`agent.py` 或 `agent.ts`），添加以下代码：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langchain.chat_models import init_chat_model

model = init_chat_model(
    "claude-sonnet-4-6",
    temperature=0
)

# Define tools
@tool
def multiply(a: int, b: int) -> int:
    """Multiply `a` and `b`.

    Args:
        a: First int
        b: Second int
    """
    return a * b

@tool
def add(a: int, b: int) -> int:
    """Adds `a` and `b`.

    Args:
        a: First int
        b: Second int
    """
    return a + b

@tool
def divide(a: int, b: int) -> float:
    """Divide `a` and `b`.

    Args:
        a: First int
        b: Second int
    """
    return a / b

# Augment the LLM with tools
tools = [add, multiply, divide]
tools_by_name = {tool.name: tool for tool in tools}
model_with_tools = model.bind_tools(tools)
```

## 2. 定义状态 {#2-define-state}

图的状态保存消息以及调用大语言模型的次数。

在工具和模型的定义下面添加这段代码：

> [!TIP]
>
> 在智能体的整个执行过程中，LangGraph 会保留图状态。
>
> 把 `Annotated` 和 `operator.add` 配合使用，可以将新消息追加到列表中，而不是替换整个列表。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import AnyMessage
from typing_extensions import TypedDict, Annotated
import operator

class MessagesState(TypedDict):
    messages: Annotated[list[AnyMessage], operator.add]
    llm_calls: int
```

## 3. 定义模型节点 {#3-define-model-node}

模型节点调用大语言模型，并决定是否调用工具。

在状态结构的定义下面添加这段代码：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import SystemMessage

def llm_call(state: dict):
    """LLM decides whether to call a tool or not"""

    return {
        "messages": [
            model_with_tools.invoke(
                [
                    SystemMessage(
                        content="You are a helpful assistant tasked with performing arithmetic on a set of inputs."
                    )
                ]
                + state["messages"]
            )
        ],
        "llm_calls": state.get('llm_calls', 0) + 1
    }
```

## 4. 定义工具节点 {#4-define-tool-node}

工具节点调用工具并返回结果。

在模型节点下面添加这段代码：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import ToolMessage

def tool_node(state: dict):
    """Performs the tool call"""

    result = []
    for tool_call in state["messages"][-1].tool_calls:
        tool = tools_by_name[tool_call["name"]]
        observation = tool.invoke(tool_call["args"])
        result.append(ToolMessage(content=observation, tool_call_id=tool_call["id"]))
    return {"messages": result}
```

## 5. 定义结束条件 {#5-define-end-logic}

条件边的路由函数检查大语言模型是否发起了工具调用，据此决定继续到工具节点还是结束。

在工具节点下面添加这段代码：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import Literal
from langgraph.graph import StateGraph, START, END

def should_continue(state: MessagesState) -> Literal["tool_node", END]:
    """Decide if we should continue the loop or stop based upon whether the LLM made a tool call"""

    messages = state["messages"]
    last_message = messages[-1]

    # If the LLM makes a tool call, then perform an action
    if last_message.tool_calls:
        return "tool_node"

    # Otherwise, we stop (reply to the user)
    return END
```

## 6. 构建并编译智能体 {#6-build-and-compile-the-agent}

在路由函数下面添加这段代码。用 [`StateGraph`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph) 构建图，再通过 [`compile`](https://reference.langchain.com/python/langgraph/graph/state/StateGraph/compile) 编译：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Build workflow
agent_builder = StateGraph(MessagesState)

# Add nodes
agent_builder.add_node("llm_call", llm_call)
agent_builder.add_node("tool_node", tool_node)

# Add edges to connect nodes
agent_builder.add_edge(START, "llm_call")
agent_builder.add_conditional_edges(
    "llm_call",
    should_continue,
    ["tool_node", END]
)
agent_builder.add_edge("tool_node", "llm_call")

# Compile the agent
agent = agent_builder.compile()
```

## 7. 配置 LangSmith 追踪 {#7-set-up-langsmith-tracing}

智能体运行时，可以在 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-quickstart) 查看工具调用和模型响应。

这一步可选。在 [smith.langchain.com](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langgraph-quickstart) 注册并创建 API 密钥，然后在运行智能体前，在终端中设置以下环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING=true
export LANGSMITH_API_KEY="your-langsmith-api-key"
```

## 8. 运行智能体 {#8-run-the-agent}

在已编译的图下面添加这段代码：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import HumanMessage

messages = [HumanMessage(content="Add 3 and 4.")]
messages = agent.invoke({"messages": messages})
for m in messages["messages"]:
    m.pretty_print()
```

运行文件：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
python agent.py
```

你应该会看到用户消息、一次对 `add` 的工具调用、工具返回的结果 `7`，以及助手的最终回复。回复措辞因模型而异，但工具结果都是 `7`。

如需检查自己的文件，可以与以下完整示例对照：

> [accordion] 完整代码示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Step 2: Define tools and model
>
> from langchain.tools import tool
> from langchain.chat_models import init_chat_model
>
>
> model = init_chat_model(
>     "claude-sonnet-4-6",
>     temperature=0
> )
>
>
> # Define tools
> @tool
> def multiply(a: int, b: int) -> int:
>     """Multiply `a` and `b`.
>
>     Args:
>         a: First int
>         b: Second int
>     """
>     return a * b
>
>
> @tool
> def add(a: int, b: int) -> int:
>     """Adds `a` and `b`.
>
>     Args:
>         a: First int
>         b: Second int
>     """
>     return a + b
>
>
> @tool
> def divide(a: int, b: int) -> float:
>     """Divide `a` and `b`.
>
>     Args:
>         a: First int
>         b: Second int
>     """
>     return a / b
>
>
> # Augment the LLM with tools
> tools = [add, multiply, divide]
> tools_by_name = {tool.name: tool for tool in tools}
> model_with_tools = model.bind_tools(tools)
>
> # Step 3: Define state
>
> from langchain.messages import AnyMessage
> from typing_extensions import TypedDict, Annotated
> import operator
>
>
> class MessagesState(TypedDict):
>     messages: Annotated[list[AnyMessage], operator.add]
>     llm_calls: int
>
> # Step 4: Define model node
> from langchain.messages import SystemMessage
>
>
> def llm_call(state: MessagesState):
>     """LLM decides whether to call a tool or not"""
>
>     return {
>         "messages": [
>             model_with_tools.invoke(
>                 [
>                     SystemMessage(
>                         content="You are a helpful assistant tasked with performing arithmetic on a set of inputs."
>                     )
>                 ]
>                 + state["messages"]
>             )
>         ],
>         "llm_calls": state.get('llm_calls', 0) + 1
>     }
>
>
> # Step 5: Define tool node
>
> from langchain.messages import ToolMessage
>
>
> def tool_node(state: MessagesState):
>     """Performs the tool call"""
>
>     result = []
>     for tool_call in state["messages"][-1].tool_calls:
>         tool = tools_by_name[tool_call["name"]]
>         observation = tool.invoke(tool_call["args"])
>         result.append(ToolMessage(content=observation, tool_call_id=tool_call["id"]))
>     return {"messages": result}
>
> # Step 6: Define end logic
>
> from typing import Literal
> from langgraph.graph import StateGraph, START, END
>
>
> # Conditional edge function to route to the tool node or end based upon whether the LLM made a tool call
> def should_continue(state: MessagesState) -> Literal["tool_node", END]:
>     """Decide if we should continue the loop or stop based upon whether the LLM made a tool call"""
>
>     messages = state["messages"]
>     last_message = messages[-1]
>
>     # If the LLM makes a tool call, then perform an action
>     if last_message.tool_calls:
>         return "tool_node"
>
>     # Otherwise, we stop (reply to the user)
>     return END
>
> # Step 7: Build and compile the agent
>
> # Build workflow
> agent_builder = StateGraph(MessagesState)
>
> # Add nodes
> agent_builder.add_node("llm_call", llm_call)
> agent_builder.add_node("tool_node", tool_node)
>
> # Add edges to connect nodes
> agent_builder.add_edge(START, "llm_call")
> agent_builder.add_conditional_edges(
>     "llm_call",
>     should_continue,
>     ["tool_node", END]
> )
> agent_builder.add_edge("tool_node", "llm_call")
>
> # Compile the agent
> agent = agent_builder.compile()
>
>
> # Step 8: Set up LangSmith tracing (optional)
> # export LANGSMITH_TRACING=true
> # export LANGSMITH_API_KEY="your-langsmith-api-key"
>
> # Step 9: Run the agent
> from langchain.messages import HumanMessage
> messages = [HumanMessage(content="Add 3 and 4.")]
> messages = agent.invoke({"messages": messages})
> for m in messages["messages"]:
>     m.pretty_print()
> ```

## 后续步骤 {#next-steps}

现在你已经有了一个可运行的计算器智能体。接下来可以选择以下任一主题：

* **使用图 API 构建**：[图 API 构建检查清单](https://docs.langchain.com/oss/python/langgraph/use-graph-api.md)和[用图 API 思考工作流](https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api.md)。
* **加入持久化**：使用[检查点保存器](https://docs.langchain.com/oss/python/langgraph/persistence.md)，让图可以跨会话暂停和恢复。
* **加入人工介入**：用[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)暂停执行，等待审批或修改。
* **流式输出结果**：参阅[流式输出](https://docs.langchain.com/oss/python/langgraph/streaming.md)，了解如何输出词元和状态更新。
* **深入学习**：[工作流与智能体](https://docs.langchain.com/oss/python/langgraph/workflows-agents.md)。
* **部署**：用 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md)托管智能体。
* **评估**：使用 [LangSmith 评估](https://docs.langchain.com/langsmith/evaluation-quickstart.md)测试智能体的行为。

***

[通过 MCP 接入本文档](https://docs.langchain.com/use-these-docs.md)，让你选用的智能体实时查找答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langgraph/quickstart.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose).
