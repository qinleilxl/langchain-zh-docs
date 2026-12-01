---
title: "Streaming"
titleZh: "流式传输"
source: "https://docs.langchain.com/oss/python/deepagents/streaming"
descriptionZh: "实时接收深度智能体及其子智能体的运行更新。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 流式传输

> 实时接收深度智能体及其子智能体的运行更新。

> [!TIP]
>
> 新应用建议采用[事件流](https://docs.langchain.com/oss/python/deepagents/event-streaming.md)，即 Deep Agents v0.6 引入的类型化投影 API。事件流为各个投影（子智能体、消息、工具调用和值）提供独立迭代器。可以分别消费各个流，而不用判断每个 `stream_mode` 数据块的类型。

Deep Agents 基于 LangGraph 的流式传输基础设施，并原生支持子智能体事件流。深度智能体委派任务后，你可以独立接收各子智能体的更新，实时跟踪进度、LLM 令牌和工具调用。

深度智能体的流式传输支持以下功能：

* [**流式接收子智能体进度**](#subagent-progress)：跟踪各个并行运行的子智能体的执行情况。
* [**流式接收 LLM 令牌**](#llm-tokens)：接收主智能体及各子智能体的令牌。
* [**流式接收工具调用**](#tool-calls)：查看子智能体执行过程中的工具调用及其结果。
* [**流式接收自定义更新**](#custom-updates)：从子智能体节点发出用户定义的信号。

## 启用子图流式传输 {#enable-subgraph-streaming}

Deep Agents 使用 LangGraph 的子图流式传输来发出子智能体执行事件。要接收这些事件，请在启用流式传输时设置 `stream_subgraphs`。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     system_prompt="You are a helpful research assistant",
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches a topic in depth",
>             "system_prompt": "You are a thorough researcher.",
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
>     stream_mode="updates",
>     subgraphs=True,  # [!code highlight]
>     version="v2",  # [!code highlight]
> ):
>     if chunk["type"] == "updates":
>         if chunk["ns"]:
>             # Subagent event - namespace identifies the source
>             print(f"[subagent: {chunk['ns']}]")
>         else:
>             # Main agent event
>             print("[main agent]")
>         print(chunk["data"])
> ```

## 命名空间 {#namespaces}

启用 `subgraphs` 后，每个流式事件都包含标识发出事件的智能体的**命名空间**。命名空间由代表智能体层级的节点名称及任务 ID 路径构成。

| 命名空间 | 来源 |
| - | - |
| `()`（空） | 主智能体 |
| `("tools:abc123",)` | 主智能体中 ID 为 `abc123` 的 `task` 工具调用派生的子智能体 |

对于每个更新块，字典的键是[图节点名](#inspect-graph-nodes)，例如 `tools` 和模型节点 `model`。

可使用命名空间将事件路由到正确的界面组件：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for chunk in agent.stream(
    {"messages": [{"role": "user", "content": "Plan my vacation"}]},
    stream_mode="updates",
    subgraphs=True,
    version="v2",
):
    if chunk["type"] == "updates":
        # Check if this event came from a subagent
        is_subagent = any(
            segment.startswith("tools:") for segment in chunk["ns"]
        )

        if is_subagent:
            # Extract the tool call ID from the namespace
            tool_call_id = next(
                s.split(":")[1] for s in chunk["ns"] if s.startswith("tools:")
            )
            print(f"Subagent {tool_call_id}: {chunk['data']}")
        else:
            print(f"Main agent: {chunk['data']}")
```

## 查看图节点 {#inspect-graph-nodes}

`create_deep_agent` 返回一个已编译的 LangGraph 图。使用 `stream_mode="updates"` 时，每个更新块以节点名为键。要按节点筛选更新或渲染进度，先确认当前图中的节点名。如果不需要读取这些键，优先使用[事件流](/sections/deep-agents/event-streaming/)。

可以这样列出当前智能体配置中的节点：

```python
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
)
print(list(agent.get_graph().nodes))
```

每个深度智能体都有 `model` 和 `tools` 两个核心循环节点。实现了 `before_agent`、`before_model`、`after_model` 或 `after_agent` 钩子的中间件，会添加以 `{MiddlewareName}.{hook}` 命名的节点，例如 `PatchToolCallsMiddleware.before_agent`。实际节点取决于 Deep Agents 框架及你的配置所加载的中间件。

关于如何在 LangChain 中用相同的键筛选更新，参见[智能体进度](/docs/streaming/#agent-progress)。

## 子智能体进度 {#subagent-progress}

使用 `stream_mode="updates"` 按步骤跟踪子智能体进度。适合展示哪些子智能体正在运行、完成了哪些工作。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     system_prompt=(
>         "You are a project coordinator with no research knowledge. "
>         "For every user request, you must call the task() tool with "
>         "subagent_type set to researcher. Never answer research questions yourself. "
>         "Keep your final response to one sentence."
>     ),
>     subagents=[
>         {
>             "name": "researcher",
>             "description": "Researches topics thoroughly",
>             "system_prompt": (
>                 "You are a thorough researcher. Research the given topic "
>                 "and provide a concise summary in 2-3 sentences."
>             ),
>         },
>     ],
> )
>
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Write a short summary about AI safety"}]},
>     stream_mode="updates",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "updates":
>         # Main agent updates (empty namespace)
>         if not chunk["ns"]:
>             for node_name, data in chunk["data"].items():
>                 if node_name == "tools":
>                     # Subagent results returned to main agent
>                     for msg in data.get("messages", []):
>                         if msg.type == "tool":
>                             print(f"\nSubagent complete: {msg.name}")
>                             print(f"  Result: {str(msg.content)[:200]}...")
>                 else:
>                     print(f"[main agent] step: {node_name}")
>
>         # Subagent updates (non-empty namespace)
>         else:
>             for node_name, data in chunk["data"].items():
>                 print(f"  [{chunk['ns'][0]}] step: {node_name}")
> ```

```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[main agent] step: model
  [tools:call_abc123] step: model
  [tools:call_abc123] step: tools
  [tools:call_abc123] step: model

Subagent complete: task
  Result: ## AI Safety Report...
[main agent] step: model
```

## LLM 令牌 {#llm-tokens}

使用 `stream_mode="messages"` 流式接收主智能体和子智能体的单个令牌。每条消息事件都会携带标识源智能体的元数据。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
current_source = ""

for chunk in agent.stream(
    {"messages": [{"role": "user", "content": "Research quantum computing advances"}]},
    stream_mode="messages",
    subgraphs=True,
    version="v2",
):
    if chunk["type"] == "messages":
        token, metadata = chunk["data"]

        # Check if this event came from a subagent (namespace contains "tools:")
        is_subagent = any(s.startswith("tools:") for s in chunk["ns"])

        if is_subagent:
            # Token from a subagent
            subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
            if subagent_ns != current_source:
                print(f"\n\n--- [subagent: {subagent_ns}] ---")
                current_source = subagent_ns
            if token.content:
                print(token.content, end="", flush=True)
        else:
            # Token from the main agent
            if "main" != current_source:
                print("\n\n--- [main agent] ---")
                current_source = "main"
            if token.content:
                print(token.content, end="", flush=True)

print()
```

## 工具调用 {#tool-calls}

子智能体使用工具时，可以流式接收工具调用事件，展示各自的工作。工具调用数据块会出现在 `messages` 流模式下。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.messages import AIMessageChunk, ToolMessage

for chunk in agent.stream(
    {"messages": [{"role": "user", "content": "Research recent quantum computing advances"}]},
    stream_mode="messages",
    subgraphs=True,
    version="v2",
):
    if chunk["type"] == "messages":
        token, metadata = chunk["data"]

        # Identify source: "main" or the subagent namespace segment
        is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
        source = next((s for s in chunk["ns"] if s.startswith("tools:")), "main") if is_subagent else "main"

        # Tool call chunks (streaming tool invocations)
        if isinstance(token, AIMessageChunk) and token.tool_call_chunks:
            for tc in token.tool_call_chunks:
                if tc.get("name"):
                    print(f"\n[{source}] Tool call: {tc['name']}")
                # Args stream in chunks - write them incrementally
                if tc.get("args"):
                    print(tc["args"], end="", flush=True)

        # Tool results
        if isinstance(token, ToolMessage):
            print(f"\n[{source}] Tool result [{token.name}]: {str(token.content)[:150]}")

        # Regular AI content (skip tool call messages)
        if (
            isinstance(token, AIMessageChunk)
            and token.content
            and not token.tool_call_chunks
        ):
            print(token.content, end="", flush=True)

print()
```

## 自定义更新 {#custom-updates}

在子智能体的工具内部使用 [`get_stream_writer`](https://reference.langchain.com/python/langgraph/config/get_stream_writer) 发出自定义进度事件：

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import time
> from langchain.tools import tool
> from langgraph.config import get_stream_writer
> from deepagents import create_deep_agent
>
>
> @tool
> def analyze_data(topic: str) -> str:
>     """Run a data analysis on a given topic.
>
>     This tool performs the actual analysis and emits progress updates.
>     You MUST call this tool for any analysis request.
>     """
>     writer = get_stream_writer()
>
>     writer({"status": "starting", "topic": topic, "progress": 0})
>     time.sleep(0.5)
>
>     writer({"status": "analyzing", "progress": 50})
>     time.sleep(0.5)
>
>     writer({"status": "complete", "progress": 100})
>     return (
>         f'Analysis of "{topic}": Customer sentiment is 85% positive, '
>         "driven by product quality and support response times."
>     )
>
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     system_prompt=(
>         "You are a coordinator. For any analysis request, you MUST delegate "
>         "to the analyst subagent using the task tool. Never try to answer directly. "
>         "After receiving the result, summarize it in one sentence."
>     ),
>     subagents=[
>         {
>             "name": "analyst",
>             "description": "Performs data analysis with real-time progress tracking",
>             "system_prompt": (
>                 "You are a data analyst. You MUST call the analyze_data tool "
>                 "for every analysis request. Do not use any other tools. "
>                 "After the analysis completes, report the result."
>             ),
>             "tools": [analyze_data],
>         },
>     ],
> )
>
> custom_event_count = 0
> for chunk in agent.stream(
>     {"messages": [{"role": "user", "content": "Analyze customer satisfaction trends"}]},
>     stream_mode="custom",
>     subgraphs=True,
>     version="v2",
> ):
>     if chunk["type"] == "custom":
>         custom_event_count += 1
>         is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
>         if is_subagent:
>             subagent_ns = next(s for s in chunk["ns"] if s.startswith("tools:"))
>             print(f"[{subagent_ns}]", chunk["data"])
>         else:
>             print("[main]", chunk["data"])
> ```

```shell title="Output" theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[tools:call_abc123] {'status': 'starting', 'topic': 'customer satisfaction trends', 'progress': 0}
[tools:call_abc123] {'status': 'analyzing', 'progress': 50}
[tools:call_abc123] {'status': 'complete', 'progress': 100}
```

## 同时使用多种流模式 {#stream-multiple-modes}

组合多个流模式，了解智能体的完整执行情况：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Skip internal middleware steps - only show meaningful node names
INTERESTING_NODES = {"model", "tools"}

last_source = ""
mid_line = False  # True when we've written tokens without a trailing newline

for chunk in agent.stream(
    {"messages": [{"role": "user", "content": "Analyze the impact of remote work on team productivity"}]},
    stream_mode=["updates", "messages", "custom"],
    subgraphs=True,
    version="v2",
):
    is_subagent = any(s.startswith("tools:") for s in chunk["ns"])
    source = "subagent" if is_subagent else "main"

    if chunk["type"] == "updates":
        for node_name in chunk["data"]:
            if node_name not in INTERESTING_NODES:
                continue
            if mid_line:
                print()
                mid_line = False
            print(f"[{source}] step: {node_name}")

    elif chunk["type"] == "messages":
        token, metadata = chunk["data"]
        if token.content:
            # Print a header when the source changes
            if source != last_source:
                if mid_line:
                    print()
                    mid_line = False
                print(f"\n[{source}] ", end="")
                last_source = source
            print(token.content, end="", flush=True)
            mid_line = True

    elif chunk["type"] == "custom":
        if mid_line:
            print()
            mid_line = False
        print(f"[{source}] custom event:", chunk["data"])

print()
```

## 常用模式 {#common-patterns}

### 跟踪子智能体的生命周期 {#track-subagent-lifecycle}

观察子智能体何时启动、运行和完成：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
active_subagents = {}

for chunk in agent.stream(
    {"messages": [{"role": "user", "content": "Research the latest AI safety developments"}]},
    stream_mode="updates",
    subgraphs=True,
    version="v2",
):
    if chunk["type"] == "updates":
        for node_name, data in chunk["data"].items():
            # ─── Phase 1: Detect subagent starting ────────────────────────
            # When the main agent's model node contains task tool calls,
            # a subagent has been spawned.
            if not chunk["ns"] and node_name == "model":
                for msg in data.get("messages", []):
                    for tc in getattr(msg, "tool_calls", []):
                        if tc["name"] == "task":
                            active_subagents[tc["id"]] = {
                                "type": tc["args"].get("subagent_type"),
                                "description": tc["args"].get("description", "")[:80],
                                "status": "pending",
                            }
                            print(
                                f'[lifecycle] PENDING  → subagent "{tc["args"].get("subagent_type")}" '
                                f'({tc["id"]})'
                            )

            # ─── Phase 2: Detect subagent running ─────────────────────────
            # When we receive events from a tools:UUID namespace, that
            # subagent is actively executing.
            if chunk["ns"] and chunk["ns"][0].startswith("tools:"):
                pregel_id = chunk["ns"][0].split(":")[1]
                # Check if any pending subagent needs to be marked running.
                # Note: the pregel task ID differs from the tool_call_id,
                # so we mark any pending subagent as running on first subagent event.
                for sub_id, sub in active_subagents.items():
                    if sub["status"] == "pending":
                        sub["status"] = "running"
                        print(
                            f'[lifecycle] RUNNING  → subagent "{sub["type"]}" '
                            f"(pregel: {pregel_id})"
                        )
                        break

            # ─── Phase 3: Detect subagent completing ──────────────────────
            # When the main agent's tools node returns a tool message,
            # the subagent has completed and returned its result.
            if not chunk["ns"] and node_name == "tools":
                for msg in data.get("messages", []):
                    if msg.type == "tool":
                        sub = active_subagents.get(msg.tool_call_id)
                        if sub:
                            sub["status"] = "complete"
                            print(
                                f'[lifecycle] COMPLETE → subagent "{sub["type"]}" '
                                f"({msg.tool_call_id})"
                            )
                            print(f"  Result preview: {str(msg.content)[:120]}...")

# Print final state
print("\n--- Final subagent states ---")
for sub_id, sub in active_subagents.items():
    print(f"  {sub['type']}: {sub['status']}")
```

### 处理人工介入中断 {#handle-human-in-the-loop-interrupts}

配置 [`interrupt_on`](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop) 后，`updates` 流中可能出现 `__interrupt__` 条目，暂停执行以等待人工审批。检查更新数据块中是否含有 `__interrupt__` 键，即可检测中断。恢复时传入扁平的 `{"decisions": [...]}` 数据，其格式与 `.invoke()` 中使用的相同：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.utils.uuid import uuid7

config = {"configurable": {"thread_id": str(uuid7())}}

for mode, data in agent.stream(
    {"messages": [{"role": "user", "content": "Delete temp.txt"}]},
    stream_mode=["messages", "updates"],
    config=config,
):
    if mode == "updates" and isinstance(data, dict):
        if "__interrupt__" in data:  # [!code highlight]
            for interrupt_obj in data["__interrupt__"]:
                print(f"Approval needed: {interrupt_obj.value}")
```

完整的流式恢复循环模式见[人工介入：使用流式传输处理中断](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md#handle-interrupts-with-streaming)。

## 流式数据块结构 {#stream-chunk-shapes}

使用 `subgraphs=True` 时，数据块的结构取决于传入单个还是多个流模式：

| `stream_mode` | 数据块结构 |
| - | - |
| 单一模式（例如 `"updates"`） | `(namespace, data)` |
| 多种模式（例如 `["messages", "updates"]`） | `(namespace, mode, data)` |

不使用 `subgraphs` 时，单一模式直接返回 `data`，多种模式则返回 `(mode, data)`。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Single mode + subgraphs
for namespace, data in agent.stream(
    {"messages": [{"role": "user", "content": "Research quantum computing"}]},
    stream_mode="updates",
    subgraphs=True,
):
    print(namespace)  # () for main agent, ("tools:<id>",) for subagent
    print(data)

# Multiple modes + subgraphs
for namespace, mode, data in agent.stream(
    {"messages": [{"role": "user", "content": "Research quantum computing"}]},
    stream_mode=["updates", "messages", "custom"],
    subgraphs=True,
):
    print(mode)       # "updates", "messages", or "custom"
    print(namespace)  # () for main agent, ("tools:<id>",) for subagent
    print(data)
```

LangGraph 1.1 及更高版本也支持用 `version="v2"` 返回统一的 `StreamPart` 字典格式。参见[流式输出格式（v2）](https://docs.langchain.com/oss/python/langgraph/streaming.md#stream-output-format-v2)。本页中的 Deep Agents 示例采用元组格式，与 Deep Agents 当前依赖的 LangGraph 版本对应。

## 相关文档 {#related}

* [人工介入](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)：为敏感工具操作配置审批工作流。
* [子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)：在 Deep Agents 中配置和使用子智能体。
* [前端流式传输](https://docs.langchain.com/oss/python/deepagents/frontend/overview.md)：使用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 构建 Deep Agents 的 React 界面。
* [LangChain 事件流](https://docs.langchain.com/oss/python/langchain/event-streaming.md)：了解 LangChain 智能体的通用流式传输概念。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/streaming.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
