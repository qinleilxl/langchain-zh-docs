---
title: "Memory"
titleZh: "记忆"
source: "https://docs.langchain.com/oss/python/deepagents/memory"
descriptionZh: "为基于 Deep Agents 构建的智能体添加持久记忆，让它能在多次对话中学习和改进。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 记忆

> 为基于 Deep Agents 构建的智能体添加持久记忆，让它能在多次对话中学习和改进。

记忆使智能体能在多次对话中学习和改进。Deep Agents 内置了基于文件系统的记忆：智能体以文件的形式读写记忆，你用[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)控制这些文件存储在何处。

> [!TIP]
>
> 如果想生成编码智能体能通过 [`AGENTS.md`](https://agents.md/) 找到的仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

> [!NOTE]
>
> 本页介绍**长期记忆**，也就是可以跨对话保留的记忆。有关短期记忆（单次会话中的对话历史和临时文件），请参阅[上下文工程](https://docs.langchain.com/oss/python/deepagents/context-engineering.md)。短期记忆作为智能体的[状态](https://docs.langchain.com/oss/python/langgraph/graph-api.md#state)自动管理。
>
> ![短期记忆通过检查点限定在单个线程内，长期记忆由存储层保留，可跨线程使用](https://mintcdn.com/langchain-5e9cc07a/9oyV6nbtSbBRfaE1/oss/images/deepagents/production/memory.png?fit=max\&auto=format\&n=9oyV6nbtSbBRfaE1\&q=85\&s=3ec585271dcd8d62e0207d79d68c296b)

## 记忆的工作方式 {#how-memory-works}

1. **指定智能体要使用的记忆文件。** 创建智能体时通过 `memory=` 传入文件路径。也可以通过 `skills=` 传入[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)，提供程序性记忆，也就是告诉智能体*如何做*某类任务的可复用指令。[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)决定文件存在哪里、谁可以访问。
2. **智能体读取记忆。** 智能体可以启动时将记忆文件加载到系统提示词，也可以在对话过程中按需读取。例如，[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)使用按需加载：启动时只读取技能描述，等任务匹配时再读取完整技能文件。这能在需要某项能力前节省上下文空间。
3. **智能体更新记忆（可选）。** 学到新信息后，智能体可用内置的 `edit_file` 工具更新记忆文件。默认在对话期间更新，也可在多次对话之间通过[后台归并](#background-consolidation)更新。改动会持久化，下次对话仍然可用。并非所有记忆都可写，开发者定义的[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)和[组织政策](#organization-level-memory)通常是只读的。详情见[只读记忆与可写记忆](#read-only-vs-writable-memory)。

两种常见模式是[智能体级记忆](#agent-scoped-memory)（所有用户共享）和[用户级记忆](#user-scoped-memory)（各用户隔离）。

如果想生成编码智能体能通过 [`AGENTS.md`](https://agents.md/) 找到的仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

## 记忆的作用域 {#scoped-memory}

你可以让所有使用该智能体的人访问同一份记忆文件，也可以为每位用户分别提供记忆文件。

### 智能体级记忆 {#agent-scoped-memory}

为智能体提供一个可不断演进的持久身份。智能体级记忆由所有用户共用，因此智能体能相继积累知识和习得的偏好，并逐渐形成自己的风格。随着与用户互动，它会积累专长、调整工作方法，并记住哪些做法有效。如果拥有写权限，还可以学习和更新[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)。

关键在于后端命名空间：设为 `(assistant_id,)` 后，该智能体的所有对话都会读写同一个记忆文件。

> [!NOTE]
>
> 访问 `rt.server_info` 要求 `deepagents>=0.5.0`。如果使用旧版本，请改用 `get_config()["metadata"]["assistant_id"]` 读取助手 ID。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    memory=["/memories/AGENTS.md"],
    skills=["/skills/"],
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(
                namespace=lambda rt: (
                    rt.server_info.assistant_id,  # [!code highlight]
                ),
            ),
            "/skills/": StoreBackend(
                namespace=lambda rt: (
                    rt.server_info.assistant_id,  # [!code highlight]
                ),
            ),
        },
    ),
)
```

> [accordion] 完整示例：写入初始记忆并调用
>
> 在存储中写入初始记忆，再从两个线程调用智能体，观察它如何记住并更新所学信息。
>
> `CompositeBackend` 在转发文件操作前会移除相应的路由前缀。写入初始数据时，请使用相对于后端的键，例如 `/AGENTS.md` 与 `/langgraph-docs/SKILL.md`，而不是智能体看到的 `/memories/` 或 `/skills/` 路径。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.utils.uuid import uuid7
>
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
> store = InMemoryStore()  # Use platform store when deploying to LangSmith
>
> # Seed the memory file
> store.put(
>     ("my-agent",),
>     "/AGENTS.md",
>     create_file_data("""## Response style
> - Keep responses concise
> - Use code examples where possible
> """),
> )
>
> # Seed a skill
> store.put(
>     ("my-agent",),
>     "/langgraph-docs/SKILL.md",
>     create_file_data("""---
> name: langgraph-docs
> description: Fetch relevant LangGraph documentation to provide accurate guidance.
> ---
>
> # langgraph-docs
>
> Use the fetch_url tool to read https://docs.langchain.com/llms.txt, then fetch relevant pages.
> """),
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     memory=["/memories/AGENTS.md"],
>     skills=["/skills/"],
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: ("my-agent",)
>             ),
>             "/skills/": StoreBackend(
>                 namespace=lambda rt: ("my-agent",)
>             ),
>         },
>     ),
>     store=store,
> )
>
> # Thread 1: the agent learns a new preference and saves it to memory
> config1 = {"configurable": {"thread_id": str(uuid7())}}
> agent.invoke(
>     {"messages": [{"role": "user", "content": "I prefer detailed explanations. Remember that."}]},
>     config=config1,
> )
>
> # Thread 2: the agent reads memory and applies the preference
> config2 = {"configurable": {"thread_id": str(uuid7())}}
> agent.invoke(
>     {"messages": [{"role": "user", "content": "Explain how transformers work."}]},
>     config=config2,
> )
> ```

### 用户级记忆 {#user-scoped-memory}

为每位用户提供独立的记忆文件。智能体按用户记住其偏好、上下文和历史，而核心指令保持不变。也可以为各个用户提供独立的[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)，前提是这些技能存放在用户级后端中。

命名空间使用 `(user_id,)`，因此每位用户都拥有隔离的记忆文件副本。用户 A 的偏好不会泄露到用户 B 的对话中。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    memory=["/memories/preferences.md"],
    skills=["/skills/"],
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(
                namespace=lambda rt: (rt.server_info.user.identity,),
            ),
            "/skills/": StoreBackend(
                namespace=lambda rt: (rt.server_info.user.identity,),
            ),
        },
    ),
)
```

> [accordion] 完整示例：隔离不同用户的记忆
>
> 为各用户写入初始记忆，并以两位不同用户的身份调用智能体。每位用户都只能看到自己的偏好。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.utils.uuid import uuid7
>
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
> from deepagents.backends.utils import create_file_data
> from langgraph.store.memory import InMemoryStore
>
>
> store = InMemoryStore()  # Use platform store when deploying to LangSmith
>
> # Seed preferences for two users
> store.put(
>     ("user-alice",),
>     "/preferences.md",
>     create_file_data("""## Preferences
> - Likes concise bullet points
> - Prefers Python examples
> """),
> )
> store.put(
>     ("user-bob",),
>     "/preferences.md",
>     create_file_data("""## Preferences
> - Likes detailed explanations
> - Prefers TypeScript examples
> """),
> )
>
> # Seed a skill for Alice
> store.put(
>     ("user-alice",),
>     "/langgraph-docs/SKILL.md",
>     create_file_data("""---
> name: langgraph-docs
> description: Fetch relevant LangGraph documentation to provide accurate guidance.
> ---
>
> # langgraph-docs
>
> Use the fetch_url tool to read https://docs.langchain.com/llms.txt, then fetch relevant pages.
> """),
> )
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     memory=["/memories/preferences.md"],
>     skills=["/skills/"],
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/memories/": StoreBackend(
>                 namespace=lambda rt: (rt.server_info.user.identity,),
>             ),
>             "/skills/": StoreBackend(
>                 namespace=lambda rt: (rt.server_info.user.identity,),
>             ),
>         },
>     ),
>     store=store,
> )
>
> # When deployed, each authenticated request resolves
> # `rt.server_info.user.identity` to the calling user, so Alice and Bob
> # automatically see only their own preferences.
> agent.invoke(
>     {"messages": [{"role": "user", "content": "How do I read a CSV file?"}]},
>     config={"configurable": {"thread_id": str(uuid7())}},
> )
> ```

## 进阶用法 {#advanced-usage}

除了记忆路径和作用域的基本选项，还可以从以下维度配置记忆：

| 维度 | 要回答的问题 | 选项 |
| - | - | - |
| **持续时间** | 记忆保留多久？ | [短期](https://docs.langchain.com/oss/python/deepagents/context-engineering.md)（单次对话）或[长期](#scoped-memory)（跨对话） |
| **信息类型** | 记忆包含哪类信息？ | [情景](#episodic-memory)（以往经历）、[程序性](https://docs.langchain.com/oss/python/deepagents/skills.md)（指令和技能）或[语义](https://docs.langchain.com/oss/python/concepts/memory.md#semantic-memory)（事实） |
| **作用域** | 谁能查看和修改记忆？ | [用户](#user-scoped-memory)、[智能体](#agent-scoped-memory)或[组织](#organization-level-memory) |
| **更新策略** | 何时写入记忆？ | 对话期间（默认）或[多次对话之间](#background-consolidation) |
| **读取方式** | 如何读取记忆？ | 加载到提示词（默认）或按需读取（例如[技能](https://docs.langchain.com/oss/python/deepagents/skills.md)） |
| **智能体权限** | 智能体是否能写入记忆？ | [可读写](#read-only-vs-writable-memory)（默认）或[只读](#read-only-vs-writable-memory)（如共享政策） |

### 情景记忆 {#episodic-memory}

情景记忆保存以往经历，记录发生了什么、发生的顺序和结果。语义记忆把事实和偏好存放在 `AGENTS.md` 等文件中，而情景记忆保留完整的对话上下文，因此智能体不仅能回忆*学到了什么*，还能回忆*如何解决了某个问题*。关于为编码智能体生成和维护仓库级 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

Deep Agents 已使用[检查点保存器](https://docs.langchain.com/oss/python/langgraph/checkpointers.md#checkpoints)。它是实现情景记忆的基础，每段对话都以保存了检查点的线程持久化。

要让以往对话可搜索，请将线程搜索封装为工具。`user_id` 从运行时上下文中读取，不作为参数传入：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_client
from langchain.tools import tool, ToolRuntime

client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_past_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search past conversations for relevant context."""
    user_id = runtime.server_info.user.identity  # [!code highlight]
    threads = await client.threads.search(
        metadata={"user_id": user_id},
        limit=5,
    )
    results = []
    for thread in threads:
        history = await client.threads.get_history(thread_id=thread["thread_id"])
        results.append(history)
    return str(results)
```

可调整元数据过滤器，按用户或组织限定线程搜索范围：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Search conversations for a specific user
threads = await client.threads.search(
    metadata={"user_id": user_id},
    limit=5,
)

# Search conversations across an organization
threads = await client.threads.search(
    metadata={"org_id": org_id},
    limit=5,
)
```

这对执行复杂多步任务的智能体很有帮助。例如，编码智能体可以回看上次调试过程，直接检查可能的根本原因。

### 组织级记忆 {#organization-level-memory}

组织级记忆与用户级记忆的实现方式相同，但命名空间以整个组织为范围，而不是单个用户。适合存放应适用于整个组织的各个用户和智能体的政策或知识。

组织记忆通常设为**只读**，以免共享状态成为提示词注入的渠道。详情见[只读记忆与可写记忆](#read-only-vs-writable-memory)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    memory=[
        "/memories/preferences.md",
        "/policies/compliance.md",
    ],
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(
                namespace=lambda rt: (rt.server_info.user.identity,),
            ),
            "/policies/": StoreBackend(
                namespace=lambda rt: (rt.context.org_id,),
            ),
        },
    ),
)
```

从应用程序代码中写入组织记忆：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_client
from deepagents.backends.utils import create_file_data

client = get_client(url="<DEPLOYMENT_URL>")

await client.store.put_item(
    (org_id,),
    "/compliance.md",
    create_file_data("""## Compliance policies
- Never disclose internal pricing
- Always include disclaimers on financial advice
"""),
)
```

使用[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)强制组织级记忆只读，或者使用[策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)实现自定义校验。

### 后台归并 {#background-consolidation}

默认情况下，智能体在对话期间写入记忆，处于请求的主路径上。另一种方式是在**多次对话之间**以后台任务处理记忆，有时称为**休眠时计算**。一个独立的深度智能体会回顾近期对话、提取关键事实，再将它们归并到现有记忆中。

| 方式 | 优点 | 缺点 |
| - | - | - |
| **主路径**（对话期间） | 记忆立即可用，用户可看到更新 | 增加延迟，智能体须兼顾主任务与记忆 |
| **后台**（对话之间） | 不增加用户可感知的延迟，可综合多次对话 | 记忆要到下次对话才可用，需要另一个智能体 |

大多数应用采用主路径就足够。如果需要降低延迟，或提高多次对话之间的记忆质量，可以添加后台归并。

建议在主智能体旁部署一个**归并智能体**。这个深度智能体会读取近期对话历史、提取关键事实，再将它们归并到记忆存储中，由 [cron 调度](#cron)触发。按用户实际与智能体互动的频率设置周期。例如，每天流量稳定的聊天产品可以每隔几小时归并一次，每周只用几次的工具则每晚或每周运行一次即可。远超对话频率的归并只会在无内容可处理的运行中耗费 token。

#### 归并智能体 {#consolidation-agent}

归并智能体会读取近期对话历史，并将关键事实归并到记忆存储中。在 `langgraph.json` 中将它与主智能体一同注册：

```python Google
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python OpenAI
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python Anthropic
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python OpenRouter
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python Fireworks
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python Baseten
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

```python Ollama
from datetime import datetime, timedelta, timezone

from deepagents import create_deep_agent
from langchain.tools import tool, ToolRuntime
from langgraph_sdk import get_client

sdk_client = get_client(url="<DEPLOYMENT_URL>")


@tool
async def search_recent_conversations(query: str, runtime: ToolRuntime) -> str:
    """Search this user's conversations updated in the last 6 hours."""
    user_id = runtime.server_info.user.identity  # [!code highlight]

    since = datetime.now(timezone.utc) - timedelta(hours=6)
    threads = await sdk_client.threads.search(
        metadata={"user_id": user_id},
        sort_by="updated_at",
        sort_order="desc",
        limit=20,
    )
    conversations = []
    for thread in threads:
        if datetime.fromisoformat(thread["updated_at"]) < since:
            break
        state = await sdk_client.threads.get_state(thread_id=thread["thread_id"])
        conversations.append(state["values"]["messages"])
    return str(conversations)


agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    system_prompt="""Review recent conversations and update the user's memory file.
Merge new facts, remove outdated information, and keep it concise.""",
    tools=[search_recent_conversations],
)
```

示例按用户筛选最近更新的线程，最多取 20 条，按更新时间从新到旧排列。遇到早于 6 小时窗口的线程就停止。每条对话的消息取自 `threads.get_state()` 返回的当前线程状态。`query` 是此示例工具的输入参数，但这里没有按关键词做全文搜索。

```json langgraph.json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "dependencies": ["."],
  "graphs": {
    "agent": "./agent.py:agent",
    "consolidation_agent": "./consolidation_agent.py:agent"
  },
  "env": ".env"
}
```

#### 定时运行 {#cron}

[Cron 任务](https://docs.langchain.com/langsmith/cron-jobs.md)按固定计划运行归并智能体。该智能体搜索近期对话并将内容整合为记忆。安排与使用情况相符的调度周期，使归并频率大致跟上实际活动。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    Store[(Memory store)] -.->|reads| Conv1[Conversation 1]
    Store -.->|reads| Conv2[Conversation 2]
    Cron[Cron schedule] -->|periodic| Agent[Consolidation agent]
    Agent -->|writes| Store

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33
    classDef schedule fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F

    class Conv1,Conv2 trigger
    class Agent process
    class Store output
    class Cron schedule
```

使用 cron 任务调度归并智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langgraph_sdk import get_client

client = get_client(url="<DEPLOYMENT_URL>")

cron_job = await client.crons.create(
    assistant_id="consolidation_agent",
    schedule="0 */6 * * *",
    input={"messages": [{"role": "user", "content": "Consolidate recent memories."}]},
)
```

> [!NOTE]
>
> 所有 cron 调度都按 **UTC** 解释。管理与删除任务的方法见 [cron 任务](https://docs.langchain.com/langsmith/cron-jobs.md)。

> [!WARNING]
>
> Cron 间隔必须与归并智能体的回顾窗口一致。上例每 6 小时运行一次（`0 */6 * * *`），智能体的 `search_recent_conversations` 工具向前查询 `timedelta(hours=6)`，应保持同步。若运行间隔短于回顾窗口，部分对话会被重复处理；若运行间隔长于回顾窗口，则会遗漏窗口外的记忆。

更多关于部署带后台进程的智能体，请参阅[投入生产](https://docs.langchain.com/oss/python/deepagents/going-to-production)。

### 只读记忆与可写记忆 {#read-only-vs-writable-memory}

默认情况下，智能体可以读写记忆文件。对于组织政策、合规规则等共享状态，可将记忆设为**只读**，这样智能体能引用但不能修改。此设置能阻止通过共享记忆注入提示词，并确保只有应用代码能控制文件内容。

| 权限 | 使用场景 | 工作方式 |
| - | - | - |
| **可读写**（默认） | 用户偏好、智能体自我改进、习得的[技能](https://docs.langchain.com/oss/python/deepagents/skills.md) | 智能体使用 `edit_file` 工具更新文件。 |
| **只读** | 组织政策、合规规则、共享知识库、开发者定义的[技能](https://docs.langchain.com/oss/python/deepagents/skills.md) | 由应用代码或 [Store API](https://docs.langchain.com/langsmith/custom-store.md) 写入。用[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)拒绝对特定路径的写入，或用[策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)实现自定义校验。 |

**安全考虑：** 如果一位用户可以写入另一位用户能读取的记忆，恶意用户就可能将指令注入共享状态。可通过以下措施降低风险：

* 除非有明确理由共享，否则**默认使用用户级作用域** `(user_id)`。
* 对共享政策使用**只读记忆**，由应用代码而不是智能体写入。
* 在智能体写入共享记忆前加入**人工审核**。通过[中断](https://docs.langchain.com/oss/python/langgraph/interrupts.md)要求对敏感路径的写入取得人工批准。

要强制记忆只读，请用[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)以声明方式拒绝对指定路径的写入。若要自定义校验逻辑，例如限流、审计日志或内容检查，请用[后端策略钩子](https://docs.langchain.com/oss/python/deepagents/backends.md#add-policy-hooks)。

### 并发写入 {#concurrent-writes}

不同线程可以并行写入记忆，但如果同时写入**同一个文件**，可能因最后写入覆盖之前结果而产生冲突。用户级记忆很少出现这种情况，因为用户通常一次只会进行一段会话。对于智能体级或组织级记忆，可以考虑通过[后台归并](#background-consolidation)将写入串行化，或按主题将记忆分为多个文件，减少冲突。

实际上，如果写入因冲突而失败，LLM 通常能自行重试或恢复，因此单次写入丢失往往不会造成严重问题。

### 同一部署中的多个智能体 {#multiple-agents-in-the-same-deployment}

若要在同一个部署中为各智能体分别提供记忆，请把 `assistant_id` 加入命名空间：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
StoreBackend(
    namespace=lambda rt: (
        rt.server_info.assistant_id,  # [!code highlight]
        rt.server_info.user.identity,
    ),
)
```

如果只需按智能体隔离，而无需按用户划分，只用 `assistant_id` 即可。

> [!TIP]
>
> 使用 [LangSmith 追踪](https://docs.langchain.com/langsmith/trace-with-langgraph.md)审计智能体写入记忆的内容。每次文件写入都会在追踪记录中显示为一次工具调用。

## 相关文档 {#see-also}

* [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)：生成和维护编码智能体能通过 `AGENTS.md` 找到的仓库 Wiki。
* [后端](https://docs.langchain.com/oss/python/deepagents/backends.md)：选择记忆文件的存储位置。
* [上下文工程](https://docs.langchain.com/oss/python/deepagents/context-engineering.md)：短期记忆、上下文卸载与内容摘要。
* [技能](https://docs.langchain.com/oss/python/deepagents/skills.md)：按需读取的程序性记忆。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/memory.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
