---
title: "Backends"
titleZh: "后端"
source: "https://docs.langchain.com/oss/python/deepagents/backends"
descriptionZh: "选择和配置 Deep Agents 的文件系统后端。你可以将不同路径路由到不同后端，实现虚拟文件系统，并执行访问策略。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 后端

> 选择和配置 Deep Agents 的文件系统后端。你可以将不同路径路由到不同后端，实现虚拟文件系统，并执行访问策略。

Deep Agents 通过 `ls`、`read_file`、`write_file`、`edit_file`、`delete`、`glob` 和 `grep` 等工具向智能体提供文件系统接口。这些工具通过可插拔的后端操作文件。`read_file` 在所有后端都原生支持图像文件（`.png`、`.jpg`、`.jpeg`、`.gif`、`.webp`），并把它们作为多模态内容块返回。

沙箱和 [`LocalShellBackend`](https://reference.langchain.com/python/deepagents/backends/local_shell/LocalShellBackend) 还提供 `execute` 工具。
本页介绍如何：

* [选择后端](#specify-a-backend)。

* [将不同路径路由到不同后端](#route-to-different-backends)。

* [实现自定义后端](#custom-backends)。

* [设置文件系统访问权限](#permissions)。

* [遵循后端协议](#protocol-reference)。

> [!TIP]
>
> 部署到 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 时会自动预配存储。使用 [LangSmith](https://docs.langchain.com/langsmith/observability.md) 追踪调试文件路径、权限拒绝和跨线程存储。配置方式见[可观测性快速开始](https://docs.langchain.com/langsmith/observability-quickstart.md)。
>
> 还建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，监控追踪记录、发现问题并提出修复建议。

> [!TIP]
>
> 若要生成智能体能用文件系统工具读取、且可长久保留的仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

## 快速开始 {#quickstart}

可以直接为深度智能体使用以下预构建的文件系统后端：

| 内置后端 | 说明 |
| - | - |
| [默认后端](#statebackend) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen")`。线程级。默认文件系统后端保存在 `langgraph` 状态中。文件通过检查点保存器在同一线程的多轮交互间保留，不跨线程共享。 |
| [持久化到本地文件系统](#filesystembackend-local-disk) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen", backend=FilesystemBackend(root_dir="/Users/nh/Desktop/"))`。让深度智能体访问本机的文件系统。你可以指定智能体访问的根目录，提供的 `root_dir` 必须是绝对路径。通常用 [CompositeBackend](#compositebackend-router) 封装此后端，将智能体的内部数据（已卸载的工具结果、对话历史）与项目文件分开。 |
| [持久存储（LangGraph Store）](#storebackend-langgraph-store) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen", backend=StoreBackend(namespace=lambda rt: (rt.server_info.user.identity,)), store=InMemoryStore())`。让智能体访问*跨线程保留*的长期存储。适合存放多次运行都适用的长期记忆或指令。 |
| [Context Hub](#contexthubbackend) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen", backend=ContextHubBackend("my-agent"))`。将文件持久保存在 LangSmith Hub 仓库中，无需另外预配 LangGraph 存储。 |
| [沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen", backend=sandbox)`。在隔离环境中执行代码。沙箱提供文件系统工具和运行 Shell 命令的 `execute` 工具。可使用 LangSmith、AgentCore、Daytona 等[沙箱集成](https://docs.langchain.com/oss/python/integrations/sandboxes.md)。 |
| [本地 Shell](#localshellbackend-local-shell) | `agent = create_deep_agent(model="google_genai:gemini-4-hydrogen", backend=LocalShellBackend(root_dir=".", env={"PATH": "/usr/bin:/bin"}))`。直接在宿主机上访问文件系统和执行 Shell 命令。没有隔离，仅限可控开发环境使用。参见下方[安全注意事项](#localshellbackend-local-shell)。 |
| [组合后端](#compositebackend-router) | 默认为线程级，`/memories/` 跨线程保存。组合后端能够灵活地将文件系统中的不同路径指向不同后端。下文“将路径路由到不同后端”有可直接使用的示例。 |

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph TB
    Tools[Filesystem Tools] --> Backend[Backend]

    Backend --> State[State]
    Backend --> Disk[Filesystem]
    Backend --> Store[Store]
    Backend --> ContextHub[Context Hub]
    Backend --> Sandbox[Sandbox]
    Backend --> LocalShell[Local Shell]
    Backend --> Composite[Composite]
    Backend --> Custom[Custom]

    Composite --> Router{Routes}
    Router --> State
    Router --> Disk
    Router --> Store
    Router --> ContextHub

    Sandbox --> Execute["#43; execute tool"]
    LocalShell --> Execute["#43; execute tool"]

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef decision fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class Tools trigger
    class Backend,State,Disk,Store,ContextHub,Sandbox,LocalShell,Composite,Custom process
    class Router decision
    class Execute output
```

## 内置后端 {#built-in-backends}

### StateBackend {#statebackend}

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="google_genai:gemini-4-hydrogen")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=StateBackend(),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="openai:gpt-6.1-sol")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=StateBackend(),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="anthropic:claude-sonnet-5")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=StateBackend(),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="openrouter:z-ai/glm-5.2")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=StateBackend(),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="fireworks:accounts/fireworks/models/glm-5p2")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=StateBackend(),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="baseten:zai-org/GLM-5.2")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=StateBackend(),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StateBackend

# By default we provide a StateBackend
agent = create_deep_agent(model="ollama:north-mini-code-1.0")

# Under the hood, it looks like
agent2 = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=StateBackend(),
)
```

**工作原理：**

* 通过 [`StateBackend`](https://reference.langchain.com/python/deepagents/backends/state/StateBackend) 将文件存放在当前线程的 LangGraph 智能体状态中。
* 通过检查点在同一线程内的多轮交互中保留文件。文件不跨线程共享。

> [!WARNING]
>
> 此后端设计为在图内使用。在图运行之外调用后端方法（例如 `state_backend.upload_files(...)`），直到图执行时才会生效。

**适用场景：**

* 智能体用于写入中间结果的临时空间。
* 自动将较大的工具输出移出上下文，智能体之后可分段读回。

这一后端由监督智能体与子智能体共用。子智能体写入的文件
会在该子智能体执行结束后留在 LangGraph 智能体状态中，监督智能体以及其他子智能体仍可使用。

### FilesystemBackend（本地磁盘） {#filesystembackend-local-disk}

[`FilesystemBackend`](https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend) 可读写可配置根目录下的实际文件。

> [!WARNING]
>
> 此后端授予智能体直接读写文件系统的权限。
> 请谨慎使用，仅限适合的环境。
>
> **适用场景：**
>
> * 本地开发 CLI，例如编码助手与开发工具。
> * CI/CD 流水线，注意下文的安全事项。
>
> **不适用的场景：**
>
> * Web 服务器或 HTTP API，请改用 `StateBackend`、`StoreBackend` 或[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。
>
> **安全风险：**
>
> * 智能体可以读取任何可访问的文件，包括 API 密钥、凭据及 `.env` 文件等敏感内容。
> * 与网络工具结合时，密钥可能因 SSRF 攻击而外泄。
> * 文件改动持久且不可逆。
>
> **建议的防护措施：**
>
> 1. 启用[人在回路（HITL）中间件](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)，审核敏感操作。
> 2. 不要把密钥放在可访问的文件系统路径中，尤其是在 CI/CD 环境下。
> 3. 生产环境需要操作文件系统时，应使用[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。
> 4. 务必将 `virtual_mode=True` 与 `root_dir` 配合使用，启用基于路径的访问限制，阻止 `..`、`~` 以及根目录外的绝对路径。
>
>    即使设置了 `root_dir`，默认配置（`virtual_mode=False`）也不会提供安全保护。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import FilesystemBackend

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=FilesystemBackend(root_dir=".", virtual_mode=True),
)
```

**工作原理：**

* 在可配置的 `root_dir` 下读写真实文件。
* 可以设置 `virtual_mode=True`，将路径限制在 `root_dir` 下并进行规范化。
* 使用安全路径解析，在可能的情况下防止不安全的符号链接遍历，也可用 ripgrep 加速 `grep`。

**适用场景：**

* 本机项目。
* CI 沙箱。
* 已挂载的持久卷。

若要生成智能体能用这些文件系统工具读取（从 `openwiki/` 读取）的持久仓库 Wiki，请参阅 [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)。

> [!TIP]
>
> **多数场景下，用 `CompositeBackend` 封装 `FilesystemBackend`。** Deep Agents 会自动将内部数据写入后端，例如已卸载的大型工具结果（位于 `/large_tool_results/`）和对话历史（位于 `/conversation_history/`）。单独使用 `FilesystemBackend` 时，这些内部文件会写到 `root_dir` 下的实际磁盘，与项目文件混在一起。
>
> 用 `CompositeBackend` 将项目目录路由到 `FilesystemBackend`，同时将内部路径保留在临时的 `StateBackend` 存储中：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import CompositeBackend, StateBackend, FilesystemBackend
>
> agent = create_deep_agent(
>     backend=CompositeBackend(
>         default=StateBackend(),
>         routes={
>             "/workspace/": FilesystemBackend(root_dir="/path/to/project", virtual_mode=True),
>         },
>     )
> )
> ```
>
> 这样，智能体在 `/workspace/` 下的读写会访问实际磁盘，而已卸载的工具结果和其他内部数据则留在临时状态中。更多路由方式见[将路径路由到不同后端](#route-to-different-backends)。

### LocalShellBackend（本地 Shell） {#localshellbackend-local-shell}

> [!WARNING]
>
> 此后端让智能体直接读写文件系统，**也能**在宿主机上不受限制地执行 Shell 命令。
> 请格外谨慎，仅在合适的环境中使用。
>
> **适用场景：**
>
> * 本地开发 CLI，例如编码助手和开发工具。
> * 你信任智能体所编写代码的个人开发环境。
> * 具备适当密钥管理的 CI/CD 流水线。
>
> **不适用的场景：**
>
> * 生产环境，例如 Web 服务器、API 和多租户系统。
> * 处理不可信的用户输入，或执行不可信的代码。
>
> **安全风险：**
>
> * 智能体可以用你的用户权限执行**任意 Shell 命令**。
> * 智能体可以读取任何可访问的文件，包括 API 密钥、凭据及 `.env` 文件等敏感内容。
> * 密钥可能暴露。
> * 文件修改和命令执行产生的结果可能**持久且不可逆**。
> * 命令直接在宿主系统中运行。
> * 命令可能不受限制地消耗 CPU、内存和磁盘资源。
>
> **建议的防护措施：**
>
> 1. 启用[人在回路（HITL）中间件](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)，在操作执行前进行审核和批准。**强烈推荐**这样做。
> 2. 仅在专用开发环境中运行。不要在共享系统或生产系统上使用。
> 3. 生产环境需要执行 Shell 命令时，请使用[沙箱后端](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)。
>
> **注意：** 启用了 Shell 访问时，`virtual_mode=True` 无法提供安全保护，因为命令能够访问系统上的任一路径。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import LocalShellBackend

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=LocalShellBackend(root_dir=".", virtual_mode=True, env={"PATH": "/usr/bin:/bin"}),
)
```

**工作原理：**

* 在 `FilesystemBackend` 的基础上添加 `execute` 工具，以便在宿主机上运行 Shell 命令。
* 使用 `subprocess.run(shell=True)` 直接在你的机器上运行命令，不使用沙箱隔离。
* 支持 `timeout`（默认 120 秒）、`max_output_bytes`（默认 100,000 字节），以及用于环境变量的 `env` 与 `inherit_env`。
* Shell 命令以 `root_dir` 为工作目录，但可以访问系统上的任何路径。

**适用场景：**

* 本地编码助手和开发工具。
* 信任智能体时，在开发过程中快速迭代。

### StoreBackend（LangGraph Store） {#storebackend-langgraph-store}

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=StoreBackend(
        namespace=lambda rt: (rt.server_info.user.identity,),
    ),
    store=InMemoryStore(),  # Good for local dev; omit for LangSmith Agent Server
)
```

> [!NOTE]
>
> 部署到 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 时省略 `store` 参数。平台会为你的智能体自动预配存储。上述 `rt.server_info.user.identity` 依赖 Agent Server 提供的已认证用户身份。独立运行时，请改用取自应用可信上下文的命名空间；仅限单用户的本地测试可以用 `namespace=lambda _: ("local-dev",)`。`InMemoryStore` 只在同一个存储实例存活期间跨线程保留数据，进程重启后不会保留。

> [!TIP]
>
> `namespace` 参数控制数据隔离。在多用户部署中，请始终设置[命名空间工厂函数](https://docs.langchain.com/oss/python/deepagents/backends.md#namespace-factories)，按用户或租户隔离数据。

**工作原理：**

* [`StoreBackend`](https://reference.langchain.com/python/deepagents/backends/store/StoreBackend) 将文件保存到运行时提供的 LangGraph [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 中，实现跨线程的持久存储。

**适用场景：**

* 已配置 LangGraph 存储，例如 Redis、Postgres 或基于 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 的云服务实现。
* 通过 [LangSmith Agent Server](https://docs.langchain.com/langsmith/deployment.md) 部署智能体，平台会自动预配存储。

#### 命名空间工厂函数 {#namespace-factories}

命名空间工厂函数控制 `StoreBackend` 在哪里读写数据。它接收 LangGraph 的 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime)，并返回一个字符串元组，用作存储命名空间。通过命名空间工厂函数可以隔离不同用户、租户或助手的数据。

构造 `StoreBackend` 时，将命名空间工厂函数传入 `namespace` 参数：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
NamespaceFactory = Callable[[Runtime], tuple[str, ...]]
```

`Runtime` 提供：

* `rt.context`：用户通过 LangGraph 的[上下文模式](https://docs.langchain.com/oss/python/langgraph/graph-api.md#runtime-context)传入的上下文，例如 `user_id`。
* `rt.server_info`：在 Agent Server 上运行时的服务器专用元数据，例如助手 ID、图 ID 和已验证身份的用户。
* `rt.execution_info`：执行身份信息，例如线程 ID、运行 ID 和检查点 ID。

> [!NOTE]
>
> `Runtime` 参数自 `deepagents>=0.5.2` 起可用。更早的 0.5.x 版本传入 `BackendContext`，参阅下文[从 `BackendContext` 迁移](#migrating-from-backendcontext)。`rt.server_info` 和 `rt.execution_info` 要求 `deepagents>=0.5.0`。

**常见的命名空间模式：**

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends import StoreBackend

# Per-user: each user gets their own isolated storage
backend = StoreBackend(
    namespace=lambda rt: (rt.server_info.user.identity,),  # [!code highlight]
)

# Per-assistant: all users of the same assistant share storage
backend = StoreBackend(
    namespace=lambda rt: (
        rt.server_info.assistant_id,  # [!code highlight]
    ),
)

# Per-thread: storage scoped to a single conversation
backend = StoreBackend(
    namespace=lambda rt: (
        rt.execution_info.thread_id,  # [!code highlight]
    ),
)
```

可以组合多个部分来建立更细的作用域。例如用 `(user_id, thread_id)` 按用户及对话进行隔离；若同一个作用域有多个存储命名空间，可以追加 `"filesystem"` 之类的后缀来区分。

命名空间的各部分只能包含字母数字、连字符、下划线、点、`@`、`+`、冒号和波浪号。为了防止 glob 模式注入，不接受通配符（`*`、`?`）。

> [!WARNING]
>
> 在 v0.5.0 中，`namespace` 参数将成为**必填**。新代码务必显式设置它。

> [!NOTE]
>
> 如果没有提供命名空间工厂函数，旧版默认行为会使用 LangGraph 配置元数据中的 `assistant_id`。这意味着同一个[助手](https://docs.langchain.com/langsmith/assistants.md)的所有用户共用存储。多用户的[生产部署](https://docs.langchain.com/oss/python/deepagents/going-to-production)务必提供命名空间工厂函数。

### ContextHubBackend {#contexthubbackend}

> [!NOTE]
>
> **开始前：** `ContextHubBackend` 要求在 LangSmith 中配置 Context Hub 仓库。如果不熟悉智能体仓库和技能仓库，请先阅读 [Context Hub 概念](https://docs.langchain.com/langsmith/context-engineering-concepts.md)。

`ContextHubBackend` 将智能体的文件系统保存到 LangSmith Context Hub 仓库中。它可以使用独立仓库，也可以使用链接到技能仓库的智能体仓库。

**仓库结构：** Context Hub 中的*智能体仓库*保存顶层指令和配置，例如 `AGENTS.md` 与 `tools.json`。它可链接到一个或多个*技能仓库*，每项技能被封装为一项可复用的能力，例如在 `SKILL.md` 中写明电子邮件格式或代码审查要求。传入 `ContextHubBackend("my-agent")` 时，后端会将智能体仓库挂载在文件系统的根目录；链接的技能仓库会显示为 `/skills/` 下的子目录。

因此，智能体的上下文会有意分布到多个仓库：每个智能体一个仓库，每项技能另有独立仓库。这样就能独立地管理技能版本、共享技能和在多个智能体中复用技能。有关这种拆分的原因，请参阅[链接的仓库](https://docs.langchain.com/langsmith/context-engineering-concepts.md#linked-repos)。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=ContextHubBackend("my-agent"),
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=ContextHubBackend("my-agent"),
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=ContextHubBackend("my-agent"),
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=ContextHubBackend("my-agent"),
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=ContextHubBackend("my-agent"),
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=ContextHubBackend("my-agent"),
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import ContextHubBackend

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=ContextHubBackend("my-agent"),
)
```

构造时传入 `owner/name` 或 `name` 格式的仓库标识符。

> [!NOTE]
>
> 使用 `ContextHubBackend` 之前，请先设置 `LANGSMITH_API_KEY`。

**工作原理：**

* 第一次使用时才拉取 Hub 仓库树，随后读取内存缓存。
* 通过 Hub 提交持久化写入和修改，成功提交后更新缓存。
* 使用基于父提交的乐观写入（`parent_commit`）：每次推送都以最近一次已知的提交哈希为目标。

**行为和限制：**

* 仓库不存在时，首次拉取视为空。首次成功的写入可以创建仓库。
* 如果其他写入方先更新了仓库，基于较旧父提交的写入可能失败。发生冲突时重新拉取并重试。
* `upload_files()` 接受 UTF-8 文本。非 UTF-8 文件会按路径拒绝，返回 `invalid_path`。

**适用场景：**

* 直接使用 LangSmith 持久化文件系统，无需另外接入 LangGraph `BaseStore`。
* 需要为文件系统改动保留 Hub 提交历史的工作流。

### CompositeBackend（路由后端） {#compositebackend-router}

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend
from langgraph.store.memory import InMemoryStore

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": StoreBackend(namespace=lambda _rt: ("memories",)),
        },
    ),
    store=InMemoryStore(),  # Store passed to create_deep_agent, not backend
)
```

**工作原理：**

* [`CompositeBackend`](https://reference.langchain.com/python/deepagents/backends/composite/CompositeBackend) 根据路径前缀将文件操作路由到不同后端。
* 在文件列表和搜索结果中保留原始路径前缀。

**适用场景：**

* 需要同时为智能体提供线程级和跨线程存储时，用 `CompositeBackend` 组合 `StateBackend` 与 `StoreBackend`。
* 想通过同一个文件系统为智能体提供多个信息来源时。
  * 例如，一个 Store 在 `/memories/` 下存放长期记忆，另一个自定义后端通过 /docs/ 提供文档。

## 指定后端 {#specify-a-backend}

* 向 `create_deep_agent(model=..., backend=...)` 传入后端实例。文件系统中间件会将其用于所有工具操作。
* 后端必须实现 `BackendProtocol`，例如 `StateBackend()`、`FilesystemBackend(root_dir=".")`、`StoreBackend(namespace=...)` 或 `ContextHubBackend("my-agent")`。
* 省略时默认使用 `StateBackend()`。

## 将路径路由到不同后端 {#route-to-different-backends}

可将命名空间的一部分路由到不同后端。常用做法是让 `/memories/*` 跨线程持久化，其余路径仍限定在单个线程内。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, FilesystemBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={
            "/memories/": FilesystemBackend(root_dir="/deepagents/myagent", virtual_mode=True),
        },
    )
)
```

行为：

* `/workspace/plan.md` → `StateBackend`（线程级）。
* `/memories/agent.md` → `/deepagents/myagent` 下的 `FilesystemBackend`。
* `ls`、`glob` 和 `grep` 会汇总各后端结果，并显示原始路径前缀。

注意：

* 更长的匹配前缀优先，例如路径 `"/memories/projects/"` 的路由可以覆盖 `"/memories/"` 的路由。
* 路由到 StoreBackend 时，确保通过 `create_deep_agent(model=..., store=...)` 提供存储，或者由平台预配存储。
* Deep Agents 将内部数据（已卸载的工具结果、对话历史）写入默认后端。使用 `StateBackend` 作为默认后端，以免将这些临时产物写入磁盘或长期存储。完整示例见 [FilesystemBackend 提示](#filesystembackend-local-disk)。

## 卸载二进制内容 {#offload-binary-content}

二进制内容卸载把内联媒体保存在后端，而不是将 Base64 载荷留在消息历史中。对于读取二进制文件或在用户消息中接收内联媒体的智能体，这样可减小检查点体积。此功能需要主动启用，默认关闭。

> [!NOTE]
>
> 二进制内容卸载要求 `deepagents>=0.7.21`。

在 `FilesystemMiddleware` 上设置 `offload_binary_content=True`，通过 `middleware` 列表传给 `create_deep_agent`。智能体与中间件应使用同一个后端。

载荷默认保存在 `/blobs/<sha256>` 下。如果在中间件上指定 `artifacts_root`，二进制对象将改为存放在该根目录下。

消息历史保留按内容寻址的引用。每次调用模型之前，中间件会从缓存或后端恢复原始媒体。再次读取未修改的内容时，复用同一个二进制对象；内容变更时则创建新对象。

请使用在图状态之外保存二进制对象的后端，例如沙箱或 `FilesystemBackend`。若该路径路由到 `StateBackend`，则卸载不起作用，通过 `CompositeBackend` 路由也一样。若仍用 `StateBackend` 作为默认后端，请将二进制对象目录路由到外部存储。

> [!NOTE]
>
> 用户消息中的内联媒体会在下一次模型调用时被引用替代。更早的检查点仍会保留原始输入载荷。恢复线程时，请确保二进制对象存储可访问，以便中间件恢复媒体。

## 自定义后端 {#custom-backends}

实现自定义后端，将 Deep Agents 连接到数据库、对象存储和远程文件系统等存储系统。[社区构建的后端](https://docs.langchain.com/oss/python/integrations/backends.md)中有示例。

### 实现后端协议 {#implement-the-backend-protocol}

继承 [`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol) 并实现以下方法：

| 方法 | 签名 | 用途 |
| - | - | - |
| `ls` | `(path: str) -> LsResult` | 列出给定路径的文件与目录。 |
| `read` | `(file_path: str, offset: int, limit: int) -> ReadResult` | 返回文件内容，可选择分页。 |
| `write` | `(file_path: str, content: str) -> WriteResult` | 创建或覆盖文件。 |
| `edit` | `(file_path: str, old_string: str, new_string: str, replace_all: bool) -> EditResult` | 在现有文件内查找并替换。 |
| `glob` | `(pattern: str, path: str \| None) -> GlobResult` | 返回匹配 glob 模式的路径。 |
| `grep` | `(pattern: str, path: str \| None, glob: str \| None) -> GrepResult` | 在文件内容中搜索字面字符串。 |
| `delete` | `(file_path: str) -> DeleteResult` | 可选。删除文件，或递归删除目录。若后端不支持删除，请求模型时会自动隐藏该工具。 |

要支持用于运行 Shell 命令的 `execute` 工具，请改为实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)。它在 `BackendProtocol` 上扩展了 `execute` 方法。

失败情况下，始终返回带有 `error` 字段的结构化结果类型，不要抛出异常。

> [accordion] 示例：S3 风格的后端骨架
>
> 此骨架将文件系统路径映射到对象键。用存储客户端的列出、读取、搜索、上传以及读取后修改写回操作，补全各个方法。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents.backends.protocol import (
>     BackendProtocol,
>     EditResult,
>     GlobResult,
>     GrepResult,
>     LsResult,
>     ReadResult,
>     WriteResult,
> )
>
> class S3Backend(BackendProtocol):
>     def __init__(self, bucket: str, prefix: str = ""):
>         self.bucket = bucket
>         self.prefix = prefix.rstrip("/")
>
>     def _key(self, path: str) -> str:
>         return f"{self.prefix}{path}"
>
>     def ls(self, path: str) -> LsResult:
>         ...
>
>     def read(self, file_path: str, offset: int = 0, limit: int = 2000) -> ReadResult:
>         ...
>
>     def grep(self, pattern: str, path: str | None = None, glob: str | None = None) -> GrepResult:
>         ...
>
>     def glob(self, pattern: str, path: str | None = None) -> GlobResult:
>         ...
>
>     def write(self, file_path: str, content: str) -> WriteResult:
>         ...
>
>     def edit(self, file_path: str, old_string: str, new_string: str, replace_all: bool = False) -> EditResult:
>         ...
> ```

## 权限 {#permissions}

使用[权限](https://docs.langchain.com/oss/python/deepagents/permissions.md)以声明方式控制智能体可以读写的文件和目录。权限适用于内置文件系统工具，在调用后端之前判定。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent, FilesystemPermission

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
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
    permissions=[
        FilesystemPermission(
            operations=["write"],
            paths=["/policies/**"],
            mode="deny",
        ),
    ],
)
```

规则顺序、子智能体权限以及与组合后端的交互等完整选项，见[权限指南](https://docs.langchain.com/oss/python/deepagents/permissions.md)。

## 添加策略钩子 {#add-policy-hooks}

如果需要基于路径的允许或拒绝规则以外的自定义校验，例如限流、审计日志或内容检查，可以通过继承或封装后端来执行企业规则。

阻止对给定路径前缀的写入和编辑（继承）：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends.filesystem import FilesystemBackend
from deepagents.backends.protocol import WriteResult, EditResult

class GuardedBackend(FilesystemBackend):
    def __init__(self, *, deny_prefixes: list[str], **kwargs):
        super().__init__(**kwargs)
        self.deny_prefixes = [p if p.endswith("/") else p + "/" for p in deny_prefixes]

    def write(self, file_path: str, content: str) -> WriteResult:
        if any(file_path.startswith(p) for p in self.deny_prefixes):
            return WriteResult(error=f"Writes are not allowed under {file_path}")
        return super().write(file_path, content)

    def edit(self, file_path: str, old_string: str, new_string: str, replace_all: bool = False) -> EditResult:
        if any(file_path.startswith(p) for p in self.deny_prefixes):
            return EditResult(error=f"Edits are not allowed under {file_path}")
        return super().edit(file_path, old_string, new_string, replace_all)
```

通用封装方式，适用于任意后端：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents.backends.protocol import (
    BackendProtocol, WriteResult, EditResult, LsResult, ReadResult, GrepResult, GlobResult,
)

class PolicyWrapper(BackendProtocol):
    def __init__(self, inner: BackendProtocol, deny_prefixes: list[str] | None = None):
        self.inner = inner
        self.deny_prefixes = [p if p.endswith("/") else p + "/" for p in (deny_prefixes or [])]

    def _deny(self, path: str) -> bool:
        return any(path.startswith(p) for p in self.deny_prefixes)

    def ls(self, path: str) -> LsResult:
        return self.inner.ls(path)

    def read(self, file_path: str, offset: int = 0, limit: int = 2000) -> ReadResult:
        return self.inner.read(file_path, offset=offset, limit=limit)
    def grep(self, pattern: str, path: str | None = None, glob: str | None = None) -> GrepResult:
        return self.inner.grep(pattern, path, glob)
    def glob(self, pattern: str, path: str | None = None) -> GlobResult:
        return self.inner.glob(pattern, path)
    def write(self, file_path: str, content: str) -> WriteResult:
        if self._deny(file_path):
            return WriteResult(error=f"Writes are not allowed under {file_path}")
        return self.inner.write(file_path, content)
    def edit(self, file_path: str, old_string: str, new_string: str, replace_all: bool = False) -> EditResult:
        if self._deny(file_path):
            return EditResult(error=f"Edits are not allowed under {file_path}")
        return self.inner.edit(file_path, old_string, new_string, replace_all)
```

## 从后端工厂函数迁移 {#migrate-from-backend-factories}

> [!WARNING]
>
> 从 `deepagents` 0.5.0 开始，后端工厂函数模式已**弃用**。直接传入已构造的后端实例，不要再传入工厂函数。

以前，`StateBackend` 和 `StoreBackend` 等后端需要接收运行时对象的工厂函数，因为它们运行时需要状态和存储等运行时上下文。现在，后端用 LangGraph 的辅助函数 `get_config()`、`get_store()` 和 `get_runtime()` 在内部获取上下文，因此可以直接传入实例。

### 变更内容 {#what-changed}

| 以前（已弃用） | 现在 |
| - | - |
| `backend=lambda rt: StateBackend(rt)` | `backend=StateBackend()` |
| `backend=lambda rt: StoreBackend(rt)` | `backend=StoreBackend(namespace=lambda rt: (rt.server_info.user.identity,))` |
| `backend=lambda rt: CompositeBackend(default=StateBackend(rt), ...)` | `backend=CompositeBackend(default=StateBackend(), ...)` |
| `backend: (config) => new StateBackend(config)` | `backend: new StateBackend()` |
| `backend: (config) => new StoreBackend(config)` | `backend: new StoreBackend()` |

### 已弃用的 API {#deprecated-apis}

| 已弃用 | 替代用法 |
| - | - |
| 将一个可调用对象传给 `create_deep_agent` 的 `backend=` | 直接传入后端实例。 |
| `StateBackend(runtime)` 的 `runtime` 构造参数 | `StateBackend()`（不需要参数）。 |
| `StoreBackend(runtime)` 的 `runtime` 构造参数 | `StoreBackend(namespace=...)` 或 `StoreBackend(namespace=..., store=...)`。 |
| `WriteResult` 和 `EditResult` 上的 `files_update` 字段 | 现在由后端在内部处理状态写入。 |
| 中间件中用 `Command` 封装写入或编辑工具 | 工具直接返回字符串，不需要 `Command(update=...)`。 |

> [!NOTE]
>
> 工厂函数模式在运行时仍可使用，但会发出弃用警告。请在下一次主要版本发布前更新代码，直接使用实例。

### 迁移示例 {#migration-example}

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Before (deprecated)
from deepagents import create_deep_agent
from deepagents.backends import CompositeBackend, StateBackend, StoreBackend

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=lambda rt: CompositeBackend(
        default=StateBackend(rt),
        routes={"/memories/": StoreBackend(rt, namespace=lambda rt: (rt.server_info.user.identity,))},
    ),
)

# After
agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=CompositeBackend(
        default=StateBackend(),
        routes={"/memories/": StoreBackend(namespace=lambda rt: (rt.server_info.user.identity,))},
    ),
)
```

### 从 `BackendContext` 迁移 {#migrating-from-backendcontext}

在 Python 的 `deepagents>=0.5.2` 和 TypeScript 的 `deepagents>=1.9.1` 中，命名空间工厂函数直接接收 LangGraph 的 [`Runtime`](https://reference.langchain.com/python/langgraph/runtime/Runtime)，不再接收 `BackendContext` 包装对象。旧版 `BackendContext` 形式仍可通过向后兼容的 `.runtime` 和 `.state` 访问器使用，但这些访问器会发出弃用警告，并会在 `deepagents>=0.7` 中移除。

**变更内容：**

* 工厂函数的参数改为 `Runtime`，不再是 `BackendContext`。
* 移除 `.runtime` 访问器。例如，`ctx.runtime.context.user_id` 改为 `rt.server_info.user.identity`。
* `ctx.state` 没有直接替代。命名空间信息应在一次运行期间保持稳定、只读，而状态可变且逐步更新。用状态派生命名空间可能使数据写入不同的键。若你的用例必须读取智能体状态，请[提交问题](https://github.com/langchain-ai/deepagents/issues)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Before (deprecated, removed in v0.7)
StoreBackend(
    namespace=lambda ctx: (ctx.runtime.context.user_id,),  # [!code --]
)

# After
StoreBackend(
    namespace=lambda rt: (rt.server_info.user.identity,),  # [!code ++]
)
```

## 协议参考 {#protocol-reference}

后端必须实现 [`BackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/BackendProtocol)。

必需方法：

* `ls(path: str) -> LsResult`
  * 返回至少含 `path` 的条目。如果可用，也包括 `is_dir`、`size` 与 `modified_at`。按 `path` 排序，保证输出顺序确定。
* `read(file_path: str, offset: int = 0, limit: int = 2000) -> ReadResult`
  * 成功时返回文件数据。如果文件不存在，返回 `ReadResult(error="Error: File '/x' not found")`。
* `grep(pattern: str, path: Optional[str] = None, glob: Optional[str] = None) -> GrepResult`
  * 返回结构化的匹配结果。出错时返回 `GrepResult(error="...")`，不抛出异常。
* `glob(pattern: str, path: Optional[str] = None) -> GlobResult`
  * 以 `FileInfo` 条目返回匹配的文件，无匹配则返回空列表。
* `write(file_path: str, content: str) -> WriteResult`
  * 仅创建新文件。发生冲突时返回 `WriteResult(error=...)`。成功时设置 `path`，并在状态后端中设置 `files_update={...}`；外部后端应使用 `files_update=None`。
* `edit(file_path: str, old_string: str, new_string: str, replace_all: bool = False) -> EditResult`
  * 确保 `old_string` 只出现一次，除非设置了 `replace_all=True`。找不到时返回错误。成功时包含 `occurrences`。

相关类型：

* `LsResult(error, entries)`：成功时 `entries` 为 `list[FileInfo]`，失败时为 `None`。
* `ReadResult(error, file_data)`：成功时 `file_data` 为 `FileData` 字典，失败时为 `None`。
* `GrepResult(error, matches)`：成功时 `matches` 为 `list[GrepMatch]`，失败时为 `None`。
* `GlobResult(error, matches)`：成功时 `matches` 为 `list[FileInfo]`，失败时为 `None`。
* `WriteResult(error, path, files_update)`
* `EditResult(error, path, files_update, occurrences)`
* `FileInfo` 的字段：`path`（必填），以及可选的 `is_dir`、`size`、`modified_at`。
* `GrepMatch` 的字段：`path`、`line`、`text`。
* `FileData` 的字段：`content`（str）、`encoding`（`"utf-8"` 或 `"base64"`）、`created_at`、`modified_at`。

## 相关文档 {#see-also}

* [OpenWiki](https://docs.langchain.com/oss/openwiki/overview.md)：生成智能体通过文件系统工具读取、可长期保留的仓库 Markdown。
* [记忆](https://docs.langchain.com/oss/python/deepagents/memory.md)：基于文件系统的长期记忆。
* [沙箱](https://docs.langchain.com/oss/python/deepagents/sandboxes.md)：隔离的文件系统和 Shell 执行。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/backends.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
