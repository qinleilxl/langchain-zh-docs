---
title: "Anthropic middleware integration"
titleZh: "Anthropic 中间件集成"
source: "https://docs.langchain.com/oss/python/integrations/middleware/anthropic"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Anthropic 中间件。"
integration:
  name: Anthropic middleware
  pypi: langchain-anthropic
  featured: true
  available: Prompt caching, bash tool, text editor, memory, and file search
  source: "[`langchain-ai/langchain`](https://github.com/langchain-ai/langchain/tree/master/libs/partners/anthropic)"
---

# Anthropic 中间件集成

专为 Anthropic 的 Claude 模型设计的中间件。有关背景，请参阅[中间件](/oss/langchain/middleware/overview)。

| 中间件 | 说明 |
|------------|-------------|
| [提示词缓存](#prompt-caching) | 缓存重复的提示词前缀，降低成本 |
| [Bash 工具](#bash-tool) | 使用本地命令执行能力运行 Claude 的原生 Bash 工具 |
| [文本编辑器](#text-editor) | 提供 Claude 的文本编辑工具，用于编辑文件 |
| [记忆](#memory) | 提供 Claude 的记忆工具，用于持久化智能体记忆 |
| [文件搜索](#file-search) | 提供面向基于状态的文件系统的搜索工具 |

## 中间件与工具的区别 {#middleware-vs-tools}

`langchain-anthropic` 提供两种使用 Claude 原生工具的方式：

- **中间件**（本页）：可用于生产环境的实现，内置执行、状态管理和安全策略。
- **工具**（通过 [`bind_tools`](/oss/integrations/chat/anthropic#built-in-tools) 接入）：低层组件，需要你自行提供执行逻辑。

### 如何选择 {#when-to-use-which}

| 用例 | 建议 | 原因 |
|----------|-------------|-----|
| 在生产环境中使用 Bash 的智能体 | 中间件 | 持久会话、Docker 隔离和输出脱敏 |
| 编辑保存在状态中的文件 | 中间件 | 内置 LangGraph 状态持久化 |
| 编辑文件系统中的文件 | 中间件 | 写入磁盘并校验路径 |
| 自定义执行逻辑 | 工具 | 完全控制执行过程 |
| 快速制作原型 | 工具 | 接入较简单，自行提供回调 |
| 通过 [`bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools) 在智能体之外使用 | 工具 | 中间件需要 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) |

### 功能对比 {#feature-comparison}

| 功能 | 中间件 | 工具 |
|---------|:----------:|:-----:|
| 兼容 [`create_agent`](https://reference.langchain.com/python/langchain/agents/factory/create_agent) | ✅ | ✅ |
| 兼容 [`bind_tools`](https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/bind_tools) | ❌ | ✅ |
| 内置状态管理 | ✅ | ❌ |
| 自定义执行回调 | ❌ | ✅ |


<details>
<summary>示例：中间件与工具对比</summary>


**使用中间件**（开箱即用）：

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import ClaudeBashToolMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import DockerExecutionPolicy

# Production-ready with Docker isolation, session management, etc.
agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    middleware=[
        ClaudeBashToolMiddleware(
            workspace_root="/workspace",
            execution_policy=DockerExecutionPolicy(image="python:3.11"),
            startup_commands=["pip install pandas"],
        ),
    ],
)
```

**使用工具**（自行实现执行逻辑）：

```python
import subprocess

from anthropic.types.beta import BetaToolBash20250124Param
from langchain_anthropic import ChatAnthropic
from langchain.agents import create_agent
from langchain.tools import tool

tool_spec = BetaToolBash20250124Param(
    name="bash",
    type="bash_20250124",
    strict=True,
)

@tool(extras={"provider_tool_definition": tool_spec})
def bash(*, command: str, restart: bool = False, **kw):
    """Execute a bash command."""
    if restart:
        return "Bash session restarted"
    try:
        result = subprocess.run(
            command,
            shell=True,
            capture_output=True,
            text=True,
            timeout=30,
        )
        return result.stdout + result.stderr
    except Exception as e:
        return f"Error: {e}"


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[bash],
)

result = agent.invoke(
    {"messages": [{"role": "user", "content": "List files in this directory"}]}
)
print(result["messages"][-1].content)
```


</details>


---

## 提示词缓存 {#prompt-caching}

将静态或重复使用的提示词内容（如系统提示词、工具定义和会话历史）缓存到 Anthropic 服务器，可降低成本和延迟。此中间件采用**会话缓存策略**，直接标记系统提示词和工具定义等稳定内容，并通过 `model_settings` 传递 `cache_control`。聊天模型和提供商随后负责处理消息末尾的缓存和提供商特有的缓存行为，使会话历史可在后续 API 调用中缓存并复用。

提示词缓存适用于：

- 系统提示词很长、不同请求间保持不变的应用
- 调用之间有大量工具定义保持不变的智能体
- 在多轮中反复复用早期消息记录的会话
- 将降低 API 成本和延迟作为重点的高并发部署

> [!TIP]
>
> 对于较简单的用法，也可以不使用中间件，在调用时传入 `cache_control` 来启用[自动缓存](/oss/integrations/chat/anthropic#automatic-caching)。需要明确控制系统提示词和工具定义的缓存断点时，建议使用此中间件。


> [!INFO]
>
> 了解 [Anthropic 提示词缓存](https://platform.claude.com/docs/en/build-with-claude/prompt-caching#cache-limitations)的策略和限制。


**API 参考：** [`AnthropicPromptCachingMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/prompt_caching/AnthropicPromptCachingMiddleware)

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import AnthropicPromptCachingMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt="<Your long system prompt here>",
    middleware=[AnthropicPromptCachingMiddleware(ttl="5m")], # [!code highlight]
)
```


<details>
<summary>配置选项</summary>


**`type`**（类型：`string`；默认值：`ephemeral`）

缓存类型。目前仅支持 `'ephemeral'`。


**`ttl`**（类型：`string`；默认值：`5m`）

缓存内容的有效期。有效值为 `'5m'` 或 `'1h'`。


**`min_messages_to_cache`**（类型：`number`；默认值：`0`）

开始缓存前所需的最少消息数量。


**`unsupported_model_behavior`**（类型：`string`；默认值：`warn`）

使用非 Anthropic 模型时的处理方式。可选值为 `'ignore'`、`'warn'` 或 `'raise'`。



</details>



<details>
<summary>完整示例</summary>


中间件将每个请求中截至最新消息的全部内容缓存起来，包括这条消息。在有效期（5 分钟或 1 小时）内的后续请求中，已见内容从缓存取回，无需重复处理，可显著降低成本和延迟。

**运行原理：**
1. 第一次请求：将系统提示词、工具和用户消息 *“Hi, my name is Bob”（你好，我叫 Bob）* 发送到 API 并缓存。
2. 第二次请求：从缓存中取回系统提示词、工具和第一条消息。只需处理新消息 *“What's my name?”（我叫什么名字？）* 以及模型对第一次请求的回复。
3. 后续每轮以相同方式复用已缓存的会话历史。

> [!NOTE]
>
> 提示词缓存通过缓存令牌降低 API 成本，但**不提供**会话记忆。若要在调用之间持久保存会话历史，请使用 `MemorySaver` 等[检查点后端](/oss/langgraph/checkpointers#checkpointer-libraries)。


```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import AnthropicPromptCachingMiddleware
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.memory import MemorySaver


LONG_PROMPT = """
Please be a helpful assistant.

<Lots more context ...>
"""

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    system_prompt=LONG_PROMPT,
    middleware=[AnthropicPromptCachingMiddleware(ttl="5m")], # [!code highlight]
    checkpointer=MemorySaver(),  # Persists conversation history
)

# Use a thread_id to maintain conversation state
config: RunnableConfig = {"configurable": {"thread_id": "user-123"}}

# First invocation: Creates cache with system prompt, tools, and "Hi, my name is Bob"
agent.invoke({"messages": [HumanMessage("Hi, my name is Bob")]}, config=config)

# Second invocation: Reuses cached system prompt, tools, and previous messages
# The checkpointer maintains conversation history, so the agent remembers "Bob"
result = agent.invoke({"messages": [HumanMessage("What's my name?")]}, config=config)
print(result["messages"][-1].content)
```

```text
Your name is Bob! You told me that when you introduced yourself at the start of our conversation.
```


</details>


## Bash 工具 {#bash-tool}

通过本地命令执行能力运行 Claude 的原生 `bash_20250124` 工具。

Bash 工具中间件适用于：

- 通过本地执行使用 Claude 内置的 Bash 工具
- 使用 Claude 已优化的 Bash 工具接口
- 需要与 Anthropic 模型搭配使用持久化 Shell 会话的智能体

> [!INFO]
>
> 此中间件封装 `ShellToolMiddleware`，将其作为 Claude 的原生 Bash 工具公开。


**API 参考：** [`ClaudeBashToolMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/bash/ClaudeBashToolMiddleware)

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import ClaudeBashToolMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[ # [!code highlight]
        ClaudeBashToolMiddleware( # [!code highlight]
            workspace_root="/workspace", # [!code highlight]
        ), # [!code highlight]
    ], # [!code highlight]
)
```


<details>
<summary>配置选项</summary>


`ClaudeBashToolMiddleware` 接受 [`ShellToolMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolMiddleware) 的所有参数，包括：

**`workspace_root`**（类型：`str | Path | None`）

Shell 会话的基础目录。


**`startup_commands`**（类型：`tuple[str, ...] | list[str] | str | None`）

会话开始时运行的命令。


**`execution_policy`**（类型：`BaseExecutionPolicy | None`）

执行策略（`HostExecutionPolicy`、`DockerExecutionPolicy` 或 `CodexSandboxExecutionPolicy`）。


**`redaction_rules`**（类型：`tuple[RedactionRule, ...] | list[RedactionRule] | None`）

命令输出的脱敏规则。


完整配置说明请参阅 [Shell 工具](/oss/langchain/middleware/built-in#shell-tool)。


</details>



<details>
<summary>完整示例</summary>


```python
import tempfile

from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import ClaudeBashToolMiddleware
from langchain.agents import create_agent
from langchain.agents.middleware import DockerExecutionPolicy

# Create a temporary workspace directory for this demo.
# In production, use a persistent directory path.
workspace = tempfile.mkdtemp(prefix="agent-workspace-")

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[ # [!code highlight]
        ClaudeBashToolMiddleware( # [!code highlight]
            workspace_root=workspace, # [!code highlight]
            startup_commands=["echo 'Session initialized'"], # [!code highlight]
            execution_policy=DockerExecutionPolicy( # [!code highlight]
                image="python:3.11-slim", # [!code highlight]
            ), # [!code highlight]
        ), # [!code highlight]
    ], # [!code highlight]
)

# Claude can now use its native bash tool
result = agent.invoke(
    {"messages": [{"role": "user", "content": "What version of Python is installed?"}]}
)
print(result["messages"][-1].content)
```

```text
Python 3.11.14 is installed.
```


</details>



## 文本编辑器 {#text-editor}

提供 Claude 的文本编辑工具（`text_editor_20250728`），用于创建和编辑文件。

文本编辑器中间件适用于：

- 基于文件的智能体工作流
- 编辑和重构代码
- 涉及多个文件的项目
- 需要持久化文件存储的智能体

> [!NOTE]
>
> 有两种实现：**基于状态**（文件保存在 LangGraph 状态中）和**基于文件系统**（文件保存在磁盘上）。


**API 参考：**
- [`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware)
- [`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware)

```python State-based text editor
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import StateClaudeTextEditorMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[StateClaudeTextEditorMiddleware()], # [!code highlight]
)
```

```python Filesystem-based text editor
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import FilesystemClaudeTextEditorMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[ # [!code highlight]
        FilesystemClaudeTextEditorMiddleware( # [!code highlight]
            root_path="/workspace", # [!code highlight]
        ), # [!code highlight]
    ], # [!code highlight]
)
```

Claude 的文本编辑工具支持以下命令：

- `view`：查看文件内容或列出目录。
- `create`：创建新文件。
- `str_replace`：替换文件中的字符串。
- `insert`：在指定行插入文本。
- `delete`：删除文件。
- `rename`：重命名或移动文件。


<details>
<summary>配置选项</summary>


**[`StateClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeTextEditorMiddleware)（基于状态）**

**`allowed_path_prefixes`**（类型：`Sequence[str] | None`）

可选的允许路径前缀列表。指定后，仅允许访问以这些前缀开头的路径。


**[`FilesystemClaudeTextEditorMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeTextEditorMiddleware)（基于文件系统）**

**`root_path`**（类型：`str`；必填）

文件操作的根目录。


**`allowed_prefixes`**（类型：`list[str] | None`）

可选的允许虚拟路径前缀列表（默认 `["/"]`）。


**`max_file_size_mb`**（类型：`int`；默认值：`10`）

最大文件大小（MB）。



</details>




<details>
<summary>完整示例：基于状态的文本编辑器</summary>


```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import StateClaudeTextEditorMiddleware
from langchain.agents import create_agent
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.memory import MemorySaver


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[
        StateClaudeTextEditorMiddleware( # [!code highlight]
            allowed_path_prefixes=["/project"], # [!code highlight]
        ), # [!code highlight]
    ],
    checkpointer=MemorySaver(),
)

# Use a thread_id to persist state across invocations
config: RunnableConfig = {"configurable": {"thread_id": "my-session"}}

# Claude can now create and edit files (stored in LangGraph state)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Create a file at /project/hello.py with a simple hello world program"}]},
    config=config,
)
print(result["messages"][-1].content)
```

```text
I've created a simple "Hello, World!" program at `/project/hello.py`. The program uses Python's `print()` function to display "Hello, World!" to the console when executed.
```


</details>



<details>
<summary>完整示例：基于文件系统的文本编辑器</summary>


```python
import tempfile

from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import FilesystemClaudeTextEditorMiddleware
from langchain.agents import create_agent


# Create a temporary workspace directory for this demo.
# In production, use a persistent directory path.
workspace = tempfile.mkdtemp(prefix="editor-workspace-")

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[
        FilesystemClaudeTextEditorMiddleware( # [!code highlight]
            root_path=workspace, # [!code highlight]
            allowed_prefixes=["/src"], # [!code highlight]
            max_file_size_mb=10, # [!code highlight]
        ), # [!code highlight]
    ],
)

# Claude can now create and edit files (stored on disk)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Create a file at /src/hello.py with a simple hello world program"}]}
)
print(result["messages"][-1].content)
```

```text
I've created a simple "Hello, World!" program at `/src/hello.py`. The program uses Python's `print()` function to display "Hello, World!" to the console when executed.
```


</details>




## 记忆 {#memory}

提供 Claude 的记忆工具（`memory_20250818`），用于跨会话轮次持久化智能体记忆。

记忆中间件适用于：

- 长时间进行的智能体对话
- 在中断前后保留上下文
- 跟踪任务进度
- 持久化管理智能体状态

> [!INFO]
>
> Claude 的记忆工具使用 `/memories` 目录，并自动注入系统提示词，引导智能体查看和更新记忆。


**API 参考：** [`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware)、[`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware)

```python State-based memory
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import StateClaudeMemoryMiddleware
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[StateClaudeMemoryMiddleware()], # [!code highlight]
)
```

```python Filesystem-based memory
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import FilesystemClaudeMemoryMiddleware
from langchain.agents import create_agent

agent_fs = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[ # [!code highlight]
        FilesystemClaudeMemoryMiddleware( # [!code highlight]
            root_path="/workspace", # [!code highlight]
        ), # [!code highlight]
    ], # [!code highlight]
)
```


<details>
<summary>配置选项</summary>


**[`StateClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/StateClaudeMemoryMiddleware)（基于状态）**

**`allowed_path_prefixes`**（类型：`Sequence[str] | None`）

可选的允许路径前缀列表，默认为 `["/memories"]`。


**`system_prompt`**（类型：`str`）

要注入的系统提示词。默认采用 Anthropic 推荐的记忆提示词，鼓励智能体查看和更新记忆。


**[`FilesystemClaudeMemoryMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/FilesystemClaudeMemoryMiddleware)（基于文件系统）**

**`root_path`**（类型：`str`；必填）

文件操作的根目录。


**`allowed_prefixes`**（类型：`list[str] | None`）

可选的允许虚拟路径前缀列表，默认为 `["/memories"]`。


**`max_file_size_mb`**（类型：`int`；默认值：`10`）

最大文件大小（MB）。


**`system_prompt`**（类型：`str`）

要注入的系统提示词。



</details>




<details>
<summary>完整示例：基于状态的记忆</summary>


智能体将自动：
1. 启动时检查 `/memories` 目录。
2. 执行期间记录进度和想法。
3. 随工作推进更新记忆文件。

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import StateClaudeMemoryMiddleware
from langchain.agents import create_agent
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.memory import MemorySaver


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[StateClaudeMemoryMiddleware()], # [!code highlight]
    checkpointer=MemorySaver(),
)

# Use a thread_id to persist state across invocations
config: RunnableConfig = {"configurable": {"thread_id": "my-session"}}

# Claude can now use memory to track progress (stored in LangGraph state)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Remember that my favorite color is blue, then confirm what you stored."}]},
    config=config,
)
print(result["messages"][-1].content)
```

```text
Perfect! I've stored your favorite color as **blue** in my memory system. The information is saved in my user preferences file where I can access it in future conversations.
```


</details>



<details>
<summary>完整示例：基于文件系统的记忆</summary>


智能体将自动：
1. 启动时检查 `/memories` 目录。
2. 执行期间记录进度和想法。
3. 随工作推进更新记忆文件。

```python
import tempfile

from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import FilesystemClaudeMemoryMiddleware
from langchain.agents import create_agent


# Create a temporary workspace directory for this demo.
# In production, use a persistent directory path.
workspace = tempfile.mkdtemp(prefix="memory-workspace-")

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[
        FilesystemClaudeMemoryMiddleware( # [!code highlight]
            root_path=workspace, # [!code highlight]
        ), # [!code highlight]
    ],
)

# Claude can now use memory to track progress (stored on disk)
result = agent.invoke(
    {"messages": [{"role": "user", "content": "Remember that my favorite color is blue, then confirm what you stored."}]}
)
print(result["messages"][-1].content)
```

```text
Perfect! I've stored your favorite color as **blue** in my memory system. The information is saved in my user preferences file where I can access it in future conversations.
```


</details>




## 文件搜索 {#file-search}

为 LangGraph 状态中存储的文件提供 Glob 和 Grep 搜索工具。文件搜索中间件适用于：

- 搜索基于状态的虚拟文件系统
- 与文本编辑器和记忆工具搭配
- 按模式查找文件
- 使用正则表达式搜索内容

**API 参考：** [`StateFileSearchMiddleware`](https://reference.langchain.com/python/langchain-anthropic/middleware/file_search/StateFileSearchMiddleware)

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import (
    StateClaudeTextEditorMiddleware,
    StateFileSearchMiddleware,
)
from langchain.agents import create_agent

agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[ # [!code highlight]
        StateClaudeTextEditorMiddleware(), # [!code highlight]
        StateFileSearchMiddleware(),  # Search text editor files [!code highlight]
    ], # [!code highlight]
)
```


<details>
<summary>配置选项</summary>


**`state_key`**（类型：`str`；默认值：`text_editor_files`）

保存待搜索文件的状态键。文本编辑器文件使用 `"text_editor_files"`，记忆文件使用 `"memory_files"`。



</details>




<details>
<summary>完整示例：搜索文本编辑器文件</summary>


此中间件添加适用于基于状态的文件的 Glob 和 Grep 搜索工具。

```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import (
    StateClaudeTextEditorMiddleware,
    StateFileSearchMiddleware,
)
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.memory import MemorySaver


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[
        StateClaudeTextEditorMiddleware(),
        StateFileSearchMiddleware(state_key="text_editor_files"), # [!code highlight]
    ],
    checkpointer=MemorySaver(),
)

# Use a thread_id to persist state across invocations
config: RunnableConfig = {"configurable": {"thread_id": "my-session"}}

# First invocation: Create some files using the text editor tool
result = agent.invoke(
    {"messages": [HumanMessage("Create a Python project with main.py, utils/helpers.py, and tests/test_main.py")]},
    config=config,
)

# The agent creates files, which are stored in state
print("Files created:", list(result["text_editor_files"].keys()))

# Second invocation: Search the files we just created
# State is automatically persisted via the checkpointer
result = agent.invoke(
    {"messages": [HumanMessage("Find all Python files in the project")]},
    config=config,
)
print(result["messages"][-1].content)
```

```text
Files created: ['/project/main.py', '/project/utils/helpers.py', '/project/utils/__init__.py', '/project/tests/test_main.py', '/project/tests/__init__.py', '/project/README.md']
```

```text
I found 5 Python files in the project:

1. `/project/main.py` - Main application file
2. `/project/utils/__init__.py` - Utils package initialization
3. `/project/utils/helpers.py` - Helper utilities
4. `/project/tests/__init__.py` - Tests package initialization
5. `/project/tests/test_main.py` - Main test file

Would you like me to view the contents of any of these files?
```


</details>



<details>
<summary>完整示例：搜索记忆文件</summary>


```python
from langchain_anthropic import ChatAnthropic
from langchain_anthropic.middleware import (
    StateClaudeMemoryMiddleware,
    StateFileSearchMiddleware,
)
from langchain.agents import create_agent
from langchain.messages import HumanMessage
from langchain_core.runnables import RunnableConfig
from langgraph.checkpoint.memory import MemorySaver


agent = create_agent(
    model=ChatAnthropic(model="claude-sonnet-4-6"),
    tools=[],
    middleware=[
        StateClaudeMemoryMiddleware(),
        StateFileSearchMiddleware(state_key="memory_files"), # [!code highlight]
    ],
    checkpointer=MemorySaver(),
)

# Use a thread_id to persist state across invocations
config: RunnableConfig = {"configurable": {"thread_id": "my-session"}}

# First invocation: Record some memories
result = agent.invoke(
    {"messages": [HumanMessage("Remember that the project deadline is March 15th and code review deadline is March 10th")]},
    config=config,
)

# The agent creates memory files, which are stored in state
print("Memory files created:", list(result["memory_files"].keys()))

# Second invocation: Search the memories we just recorded
# State is automatically persisted via the checkpointer
result = agent.invoke(
    {"messages": [HumanMessage("Search my memories for project deadlines")]},
    config=config,
)
print(result["messages"][-1].content)
```

```text
Memory files created: ['/memories/project_info.md']
```

```text
I found your project deadlines in my memory! Here's what I have recorded:

## Important Deadlines
- **Code Review Deadline:** March 10th
- **Project Deadline:** March 15th

## Notes
- Code review must be completed 5 days before final project deadline
- Need to ensure all code is ready for review by March 10th

Is there anything specific about these deadlines you'd like to know or update?
```


</details>
