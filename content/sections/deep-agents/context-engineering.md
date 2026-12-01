---
title: "Context engineering in Deep Agents"
titleZh: "Deep Agents 中的上下文工程"
source: "https://docs.langchain.com/oss/python/deepagents/context-engineering"
descriptionZh: "控制深度智能体可访问的上下文，以及在长时间运行的任务中如何管理这些上下文。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# Deep Agents 中的上下文工程

> 控制深度智能体可访问的上下文，以及在长时间运行的任务中如何管理这些上下文。

上下文工程是以合适的格式提供相关信息和工具，让深度智能体能可靠地完成任务。

深度智能体可以访问多种上下文。
有些来源在智能体启动时就提供，有些则要到运行时才可用，例如用户输入。
深度智能体内置了管理长会话上下文的机制。

本页概述深度智能体可以访问和管理的各类上下文。

> [!TIP]
>
> 如果你刚接触上下文工程，请参阅[概念概览](https://docs.langchain.com/oss/python/concepts/context.md)，了解上下文的类型和适用场景。

## 上下文类型 {#types-of-context}

| 上下文类型 | 你可以控制什么 | 作用范围 |
| - | - | - |
| **[输入上下文](#input-context)** | 智能体启动时进入提示词的内容，包括系统提示词、记忆和技能 | 静态，每次运行都应用 |
| **[运行时上下文](#runtime-context)** | 调用时传入的静态配置，包括用户元数据、API 密钥和连接 | 每次运行独立设置，会传给子智能体 |
| **[上下文压缩](#context-compression)** | 内置的内容卸载和摘要机制，使上下文保持在窗口限制内 | 接近限制时自动执行 |
| **[上下文隔离](#context-isolation-with-subagents)** | 用子智能体隔离处理量较大的工作，仅将结果交回主智能体 | 每次委派时对相应子智能体生效 |
| **[长期记忆](#long-term-memory)** | 使用虚拟文件系统进行跨线程的持久存储 | 跨对话保留 |

## 输入上下文 {#input-context}

输入上下文是在深度智能体启动时提供、并成为系统提示词一部分的信息。最终提示词由多个来源组成：

<Card title="系统提示词" href="#system-prompt" icon="external-link" rich>
你提供的自定义指令，以及智能体的内置说明。
</Card>

<Card title="记忆" href="#memory" icon="external-link" rich>
可持久保存的 `AGENTS.md` 文件，配置后总会加载。
</Card>

<Card title="技能" href="#skills" icon="external-link" rich>
相关时才加载的能力，采用渐进式披露。
</Card>

<Card title="工具提示词" href="#tool-prompts" icon="external-link" rich>
如何使用内置工具或自定义工具的说明。
</Card>

### 系统提示词 {#system-prompt}

自定义系统提示词会放在内置系统提示词之前。后者包含文件系统工具及子智能体的使用说明。可以用自定义提示词定义智能体的角色、行为和知识：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    system_prompt=(
        "You are a research assistant specializing in scientific literature. "
        "Always cite sources. Use subagents for parallel research on different topics."
    ),
)
```

`system_prompt` 参数是静态的，不随每次调用变化。
有些场景需要动态提示词，例如根据权限告诉模型“你有管理员权限”或“你只有只读权限”，或从[长期记忆](#long-term-memory)加入“用户偏好简洁回复”等信息。
如果提示词依赖上下文或 `runtime.store`，可以用 `@dynamic_prompt` 构建根据上下文变化的指令。中间件可读取 `request.runtime.context` 与 `request.runtime.store`。
参阅[自定义配置](https://docs.langchain.com/oss/python/deepagents/customization.md#middleware)中的 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)及[添加自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)。更多示例见 [LangChain 上下文工程](https://docs.langchain.com/oss/python/langchain/context-engineering.md#system-prompt)。

如果只在工具中使用上下文或 `runtime.store`，则**不需要**中间件。工具会直接接收 [ToolRuntime](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime) 对象，其中包括 `runtime.context` 和 `runtime.store`。只有在工具需要与系统提示词更新一起封装时，才添加中间件。

> [!TIP]
>
> 如需按提供商或模型调整组装后的系统提示词，请使用[运行框架配置档](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)。`base_system_prompt` 替换原有的基础提示词，`system_prompt_suffix` 则在末尾追加内容。

### 记忆 {#memory}

记忆文件（[`AGENTS.md`](https://agents.md/)）提供持久上下文，**始终加载**到系统提示词。适合存放每次对话都需要的项目约定、用户偏好与关键指南：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    memory=["/project/AGENTS.md", "~/.deepagents/preferences.md"],
)
```

记忆与技能不同：记忆一律注入，不采用渐进式披露。让记忆保持精简，避免上下文过载；用[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)保存详细工作流与领域专用内容。配置细节见[记忆](https://docs.langchain.com/oss/python/deepagents/customization.md#memory)。

如果想生成编码智能体能通过 `AGENTS.md` 找到的仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

### 技能 {#skills}

技能提供**按需加载**的能力。启动时，智能体读取每个 `SKILL.md` 文件开头的元数据，只有判定技能与任务相关时才加载完整内容。这样既能提供专用工作流，又能减少 token 开销：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    skills=["/skills/"],
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    skills=["/skills/"],
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    skills=["/skills/"],
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    skills=["/skills/"],
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    skills=["/skills/"],
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    skills=["/skills/"],
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    skills=["/skills/"],
)
```

每个技能应专注于一个工作流或领域。过于宽泛或彼此重叠的技能会降低相关性，加载时也会扩大上下文。技能正文应保持简洁，详细参考资料可放在单独的文件中，由技能文件引用。始终适用的约定放在[记忆](#memory)中。编写和配置方法见[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)。

### 工具提示词 {#tool-prompts}

[工具](https://docs.langchain.com/oss/python/langchain/tools.md)提示词说明模型应如何使用工具。所有工具都会向模型展示在提示词中可见的元数据，通常包括模式与说明。通过 `tools` 参数传入的工具会向模型提供这些元数据（模式和说明）。深度智能体的内置工具由 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)提供，通常还会更新系统提示词，补充工具使用说明。

**内置工具**：提供运行框架能力（文件系统、子智能体和可选的任务规划）的中间件会自动向系统提示词追加工具专用指令，帮助模型有效使用这些工具。完整清单见[自定义配置](https://docs.langchain.com/oss/python/deepagents/customization.md#middleware)：

* 文件系统提示词：介绍 `ls`、`read_file`、`write_file`、`edit_file`、`delete`、`glob`、`grep`，以及使用沙箱后端时的 `execute`。

* 子智能体提示词：介绍如何通过 `task` 工具委派工作。

* 人在回路提示词：介绍如何在指定工具调用时暂停（设置 `interrupt_on` 后生效）。

* 本地上下文提示词：提供当前目录和项目信息（仅 Deep Agents Code）。

**你提供的工具**：通过 `tools` 参数传入的工具会将工具模式中的说明发送给模型。也可以添加[自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)，由它增加工具并追加相应的系统提示词指令。

请为自己提供的工具编写清晰的名称、说明和参数说明。这些内容帮助模型判断何时以及如何使用该工具。在说明中写清*何时*应使用，并介绍各参数的作用。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool


@tool(parse_docstring=True)
def search_orders(
    user_id: str,
    status: str,
    limit: int = 10,
) -> str:
    """Search for user orders by status.

    Use this when the user asks about order history or wants to check
    order status. Always filter by the provided status.

    Args:
        user_id: Unique identifier for the user
        status: Order status: 'pending', 'shipped', or 'delivered'
        limit: Maximum number of results to return
    """
    # Implementation here
    return f"orders for {user_id} with status {status} (limit {limit})"
```

> [!TIP]
>
> 若要针对特定提供商或模型覆盖内置或用户提供的工具说明，请使用[运行框架配置档](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)的 `tool_description_overrides`，按工具名称指定。
>
> 即使不使用，内置工具的完整模式仍会在每轮发送。使用 `excluded_tools` 移除智能体不应调用的工具，例如为只读智能体排除 `write_file` 或 `execute`。这样可以减少整次运行的基础提示词大小。这是配置选项，有别于[上下文压缩](#context-compression)中的自动卸载与摘要。
>
> 参阅[运行框架配置档](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)与[运行时不使用默认文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)。
>
> 对于与某个技能相关的工具，可以等技能真正需要时才把工具模式放进提示词。详见[给技能添加工具](https://docs.langchain.com/oss/python/deepagents/skills.md#add-tools-to-skills)。

内置能力见[概览](https://docs.langchain.com/oss/python/deepagents/overview.md#execution-environment)，如何直接传入工具见[自定义配置](https://docs.langchain.com/oss/python/deepagents/customization.md#tools)。

### 完整的系统提示词 {#complete-system-prompt}

深度智能体的系统消息，也就是模型在每次运行开始时收到的组装后的系统提示词，由以下部分构成：

1. 自定义 `system_prompt`（如果提供）。
2. [智能体的基础提示词](https://github.com/langchain-ai/deepagents/blob/e18e9dcd0e6edc72c0a4a5b76ae752c4bc539752/libs/deepagents/deepagents/graph.py#L37)。
3. 记忆提示词：`AGENTS.md` 和记忆使用指南（仅在提供 `memory` 时）。
4. 技能提示词：技能的位置、包含开头元数据的技能列表及使用方法（仅在提供技能时）。
5. 虚拟文件系统提示词：文件系统工具说明，以及适用时的执行工具说明。
6. 子智能体提示词：任务工具的用法。
7. 用户提供的中间件提示词（如果提供自定义中间件）。
8. 人在回路提示词（设置 `interrupt_on` 时）。

## 运行时上下文 {#runtime-context}

运行时上下文是调用智能体时传入的单次运行配置。它不会自动加入模型提示词。只有工具、中间件或其他逻辑读取并将它加入消息或系统提示词，模型才能看到。适合存放用户元数据（ID、偏好、角色）、API 密钥、数据库连接、功能开关，以及工具和运行框架需要的其他值。

通过 `context_schema` 定义这些数据的结构：使用 `dataclasses.dataclass` 或 `typing.TypedDict` 类。调用 `invoke` 或 `ainvoke` 时，用 **`context`** 参数传入值。详见[运行时](https://docs.langchain.com/oss/python/langchain/runtime.md)与 [LangGraph 运行时上下文](https://docs.langchain.com/oss/python/langgraph/graph-api.md#runtime-context)。

在工具内部，从注入的 [ToolRuntime](https://reference.langchain.com/python/langchain/tools/#langchain.tools.ToolRuntime) 读取上下文：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dataclasses import dataclass

from deepagents import create_deep_agent
from langchain.tools import ToolRuntime, tool


@dataclass
class Context:
    user_id: str
    api_key: str


@tool
def fetch_user_data(query: str, runtime: ToolRuntime[Context]) -> str:
    """Fetch data for the current user."""
    user_id = runtime.context.user_id
    return f"Data for user {user_id}: {query}"


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    tools=[fetch_user_data],
    context_schema=Context,
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "Get my recent activity"}]},
    context=Context(user_id="user-123", api_key="sk-..."),
)
```

运行时上下文**会传给所有子智能体**。子智能体运行时，收到与父智能体相同的运行时上下文。有关子智能体专用上下文（带命名空间的键），请参阅[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md#context-management)。

## 自定义状态模式 {#custom-state-schema}

> [!NOTE]
>
> 自定义状态模式要求 `deepagents>=0.6.6`。

如果智能体或中间件需要跟踪贯穿智能体整个生命周期、并保存在检查点中的数据，请使用自定义状态模式。它可以用于：

* **跟踪整次运行中的状态**：在模型调用和工具调用之间保留计数器、标志或累积值。
* **在工具与中间件间共享数据**：工具将值写入状态，中间件钩子即可读取，反之亦然。
* **实现跨模块功能**：不修改智能体核心逻辑，即可加入限流、用量统计或审计日志等功能。
* **调用时传入初始值**：在每次运行开始时初始化状态字段，让智能体在执行期间更新。

如果数据必须成为智能体可变图状态的一部分、随线程写入检查点，或可通过 `runtime.state` 取得，请使用 `state_schema`。对于用户 ID、凭据和功能开关等在单次运行中不变的输入，优先选择[运行时上下文](#runtime-context)。

自定义状态模式必须继承 [DeepAgentState](https://reference.langchain.com/python/deepagents/graph/DeepAgentState)。这样会保留 `messages` 上内置的 `DeltaChannel` 归约器，使检查点随对话变长时仍线性增长。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import DeepAgentState, create_deep_agent
from langchain.tools import ToolRuntime, tool


class ResearchState(DeepAgentState):
    page_url: str
    file_urls: list[str]


@tool
def cite_page(runtime: ToolRuntime) -> str:
    """Return the current page URL."""
    return runtime.state["page_url"]


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    tools=[cite_page],
    state_schema=ResearchState,
)

result = agent.invoke(
    {
        "messages": [{"role": "user", "content": "Cite the current page"}],
        "page_url": "https://example.com/report",
        "file_urls": [],
    },
)
```

自定义模式会与中间件提供的状态模式合并。通过 `subagents=` 传入的声明式 [SubAgent](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent) 规范，在 Deep Agents 为 `task` 工具编译它们时，会继承父智能体的 `state_schema`。[CompiledSubAgent](https://reference.langchain.com/python/deepagents/middleware/subagents/CompiledSubAgent) 可运行对象与远程 [AsyncSubAgent](https://reference.langchain.com/python/deepagents/middleware/async_subagents/AsyncSubAgent) 规范不继承，因为它们的图已编译或单独托管。如果这些图需要相同的状态字段，请用兼容的模式编译它们。

## 上下文压缩 {#context-compression}

每次调用 `create_deep_agent` 都内置上下文压缩。无需另外添加中间件，内容卸载和摘要即可工作。

耗时较长的任务会产生大段工具输出和长对话历史。
上下文压缩会减少智能体工作记忆中的信息量，同时保留与任务相关的细节。
以下内置机制可使传给 LLM 的上下文保持在其上下文窗口限制以内：

<Card title="内容卸载" href="#offloading" icon="external-link" rich>
将较大的工具输入和结果存放在文件系统中，用引用替代原始内容。
</Card>

<Card title="摘要" href="#summarization" icon="external-link" rich>
接近限制时，将较旧的消息压缩为 LLM 生成的摘要。
</Card>

要在压缩机制运行前缩小每轮发送的工具模式，可通过[运行框架配置档](https://docs.langchain.com/oss/python/deepagents/profiles.md#harness-profiles)（`excluded_tools`）排除不用的内置工具。见[工具提示词](#tool-prompts)。

### 内容卸载 {#offloading}

Deep Agents 使用[内置文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)自动卸载内容，并按需搜索和检索已卸载的内容。
当工具调用输入或结果超过 token 阈值（默认 20,000）时，会执行内容卸载：

1. **工具调用输入超过 20,000 个 token**：文件写入与编辑操作会在智能体对话历史中留下带有完整文件内容的工具调用。
   这些内容已经写入文件系统，在对话历史中重复保留通常没有必要。
   当会话上下文超过模型可用窗口的 85% 时，深度智能体会截断较旧的工具调用，用指向磁盘文件的引用来替代，从而缩小活跃上下文。

   ![内容卸载示例：将大型输入写入磁盘，工具调用使用截断后的版本](https://mintcdn.com/langchain-5e9cc07a/0G7fpRWZQ2tFN1wL/oss/images/deepagents/offloading-inputs.png?fit=max\&auto=format\&n=0G7fpRWZQ2tFN1wL\&q=85\&s=fa18372080684d661965ea6f5ed1edd0)

2. **工具调用结果超过 20,000 个 token**：深度智能体会将响应卸载到配置的后端，并用文件路径引用和前 10 行预览替代。智能体随后可按需重新读取或搜索内容。

   ![内容卸载示例：用保存位置与前 10 行预览替代大段工具结果](https://mintcdn.com/langchain-5e9cc07a/0G7fpRWZQ2tFN1wL/oss/images/deepagents/offloading-results.png?fit=max\&auto=format\&n=0G7fpRWZQ2tFN1wL\&q=85\&s=11f3da2f37cae63b8aa4c440549f1a67)

> [!NOTE]
>
> 内置上下文压缩不会缩放图像、降低图像分辨率，也不会生成视觉嵌入。多模态输入、工具输出及压缩与媒体的关系见[多模态](https://docs.langchain.com/oss/python/deepagents/multimodal.md)。

### 摘要 {#summarization}

每次调用 `create_deep_agent` 都会将 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 加入[基础中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#bare-stack)。上下文大小超过模型的上下文窗口阈值时（例如达到 `max_input_tokens` 的 85%），若没有可卸载的内容，深度智能体就会自动总结消息历史。

这一过程包括两部分：

* **上下文内摘要**：LLM 生成结构化的对话摘要，包含会话目标、已创建产物和下一步。摘要会在智能体工作记忆中替代完整对话历史。
* **保存到文件系统**：将原始对话消息的文本表示写入文件系统，作为权威记录。

智能体可以通过摘要了解既定目标和进度，需要细节时则可以搜索文件系统，找回原始文本。

摘要会改变发送给模型的消息，不会修改持久化的 `state["messages"]` 历史。保留此历史可以支持回放与评估。

若要通过自定义中间件管理上下文，应转换发往模型的请求，而不要删除或重排已持久保存的消息。只有需要实现特定应用行为时才编辑历史，不要用它例行压缩上下文。编辑源消息不会重新生成已有摘要。

![摘要示例：智能体对话历史中的多个步骤被压缩](https://mintcdn.com/langchain-5e9cc07a/0G7fpRWZQ2tFN1wL/oss/images/deepagents/summarization.png?fit=max\&auto=format\&n=0G7fpRWZQ2tFN1wL\&q=85\&s=a8fea59d4365dd688e49ce118e706e76)

**配置：**

* 达到[模型配置档](https://docs.langchain.com/oss/python/langchain/models.md#model-profiles)中 `max_input_tokens` 的 85% 时触发。
* 保留 10% 的 token 作为最近的上下文。
* 如果没有模型配置档，改用 170,000 个 token 的触发阈值，保留 6 条消息。
* 若任何模型调用抛出标准 [ContextOverflowError](https://reference.langchain.com/python/langchain-core/exceptions/ContextOverflowError)，深度智能体会立即生成摘要，再用摘要和保留的近期消息重试。
* 由模型为较旧的消息生成摘要。

若要用另一模型（通常更便宜）或自定义可调用对象生成摘要，可在[覆盖 SummarizationMiddleware](https://docs.langchain.com/oss/python/deepagents/customization.md#override-a-default-middleware-instance) 时传入 `summarizer=`。主 `model` 仍提供模型配置档和 token 计数。要求 `deepagents>=0.7.26`。

> [!TIP]
>
> 从智能体[流式传输 token](https://docs.langchain.com/oss/python/deepagents/streaming.md#llm-tokens) 时，一般会包含摘要步骤生成的 token。可通过其对应的元数据过滤这些 token：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> for token, metadata in agent.stream(
>     {"messages": [...]},
>     stream_mode="messages",
> ):
>     if metadata.get("lc_source") == "summarization":  # [!code highlight]
>         continue
>     else:
>         ...
> ```

##### 按需压缩工具 {#on-demand-compaction-tool}

默认情况下，达到上下文阈值时会自动生成摘要。
还可以为智能体提供 `compact_conversation` [工具](https://docs.langchain.com/oss/python/langchain/tools.md)，使它能按需触发压缩，例如在两个任务之间，而不必等到 85% 阈值。

要启用该工具，请通过 `create_deep_agent` 的 `middleware` 参数传入 [`create_summarization_tool_middleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_tool_middleware)。自定义中间件会插入 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)，位于 [`PatchToolCallsMiddleware`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware) 之后：

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "google_genai:gemini-4-hydrogen"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "openai:gpt-6.1-sol"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "anthropic:claude-sonnet-5"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "openrouter:z-ai/glm-5.2"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "fireworks:accounts/fireworks/models/glm-5p2"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "baseten:zai-org/GLM-5.2"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend
from deepagents.middleware.summarization import create_summarization_tool_middleware

backend = StateBackend  # if using default backend

model = "ollama:north-mini-code-1.0"
agent = create_deep_agent(
    model=model,
    middleware=[  # [!code highlight]
        create_summarization_tool_middleware(model, backend),  # [!code highlight]
    ],  # [!code highlight]
)
```

添加压缩工具不会关闭在模型上下文达到限制的 85% 时触发的自动摘要。两种方式共用同一个摘要引擎和状态。

详情见 API 参考中的 [`SummarizationToolMiddleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/SummarizationToolMiddleware) 与 [`create_summarization_tool_middleware`](https://reference.langchain.com/python/deepagents/middleware/summarization/create_summarization_tool_middleware)。

## 使用子智能体隔离上下文 {#context-isolation-with-subagents}

子智能体可解决**上下文膨胀**问题。主智能体调用网页搜索、文件读取或数据库查询等大量输出的工具时，上下文窗口很快就会被填满。子智能体能隔离这些工作，主智能体只接收最终结果，不接收为生成结果而发起的大量工具调用。还可以为每个子智能体设置独立于主智能体的模型、工具、系统提示词与技能。

**工作原理：**

* 主智能体通过 `task` 工具委派工作。
* 子智能体在自身独立的新上下文中运行。
* 子智能体自主执行到任务完成。
* 子智能体将一份最终报告交给主智能体。
* 主智能体的上下文保持精简。

**最佳实践：**

1. **委派复杂任务**：让子智能体处理会使主智能体上下文变得冗长的多步骤工作。

2. **让子智能体简洁地回复**：要求子智能体提供摘要，而非原始数据：

   ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
   research_subagent = {
       "name": "researcher",
       "description": "Conducts research on a topic",
       "system_prompt": """You are a research assistant.
       IMPORTANT: Return only the essential summary (under 500 words).
       Do NOT include raw search results or detailed tool outputs.""",
       "tools": [web_search],
   }
   ```

3. **将大量数据保存到文件系统**：子智能体可把结果写入文件，由主智能体按需读取。

配置方式见[子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)，运行时上下文的传递和各子智能体命名空间见[上下文管理](https://docs.langchain.com/oss/python/deepagents/subagents.md#context-management)。

## 长期记忆 {#long-term-memory}

使用默认文件系统时，深度智能体将工作记忆文件存储在智能体状态中，只在一个线程内保留。
长期记忆让深度智能体能够跨线程和对话保留信息。
深度智能体可用长期记忆存储用户偏好、积累的知识、研究进度，以及任何需要跨会话保存的信息。

要使用长期记忆，必须用 `CompositeBackend` 将指定路径（通常为 `/memories/`）路由到 LangGraph Store，由它提供持久的跨线程存储。
`CompositeBackend` 是一种混合存储机制：一些文件可以长期保留，另一些则只在单个线程内可访问。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

store = InMemoryStore()

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    store=store,
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    system_prompt="""When users tell you their preferences, save them to
    /memories/user_preferences.txt so you remember them in future conversations.""",
)
```

无需预先在 `/memories/` 中放入文件。
提供后端配置、存储以及系统提示词中的指令，告诉智能体*保存什么*、*保存在哪里*。
例如，可以提示智能体把偏好存到 `/memories/preferences.txt`。
路径初始为空，用户分享值得记住的信息时，智能体再通过文件系统工具（`write_file`、`edit_file`）按需创建文件。

在 LangSmith 上部署时，可通过 [Store API](https://docs.langchain.com/langsmith/custom-store.md) 写入初始记忆。
设置步骤与使用场景请参阅[长期记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)。

## 最佳实践 {#best-practices}

1. **先提供合适的输入上下文**：让记忆精简，只存放始终适用的约定；针对具体任务的能力使用专门的技能。
2. **用子智能体处理繁重工作**：将多步骤、输出量大的任务委派出去，使主智能体的上下文保持精简。
3. **在配置中调整子智能体的输出**：如果调试时发现子智能体的输出过长，可在它的 `system_prompt` 中要求总结和整合发现。
4. **利用文件系统**：将大型输出存入文件，例如由子智能体写入或通过[自动卸载](#offloading)保存，以缩小活跃上下文。模型需要细节时可用 `read_file` 和 `grep` 提取片段。
5. **说明长期记忆的结构**：告诉智能体 `/memories/` 中有什么，以及如何使用。
6. **给工具传入运行时上下文**：通过 `context` 提供工具需要的用户元数据、API 密钥及其他静态配置。

## 相关资源 {#related-resources}

* [运行框架](https://docs.langchain.com/oss/python/deepagents/overview.md)：上下文管理概览、内容卸载
  和摘要。
* [多模态](https://docs.langchain.com/oss/python/deepagents/multimodal.md)：图像、音频、视频和多模态工具输出。
* [子智能体](https://docs.langchain.com/oss/python/deepagents/subagents.md)：上下文隔离和传递运行时上下文。
* [长期记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)：跨线程持久化。
* [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)：编码智能体通过 `AGENTS.md` 找到的仓库 Wiki。
* [技能](https://docs.langchain.com/oss/python/deepagents/skills.md)：渐进式披露与编写技能。
* [后端](https://docs.langchain.com/oss/python/deepagents/backends.md)：文件系统后端与 CompositeBackend。
* [上下文概念概览](https://docs.langchain.com/oss/python/concepts/context.md)：上下文类型和生命周期。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/context-engineering.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
