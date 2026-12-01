---
title: "Sandboxes"
titleZh: "沙箱"
source: "https://docs.langchain.com/oss/python/deepagents/sandboxes"
descriptionZh: "使用沙箱后端在隔离环境中执行代码。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 沙箱

> 使用沙箱后端在隔离环境中执行代码。

智能体会生成代码、操作文件系统，并运行 Shell 命令。由于无法预知智能体会采取哪些操作，需要隔离执行环境，防止它访问宿主机的凭据、文件或网络。沙箱在智能体的执行环境与宿主系统之间建立边界，以提供这种隔离。

在 Deep Agents 中，**沙箱是一种[后端](https://docs.langchain.com/oss/python/deepagents/backends.md)**，用于定义智能体的运行环境。与只提供文件操作的其他后端（State、Filesystem、Store）不同，沙箱后端还为智能体提供用于运行 Shell 命令的 `execute` 工具。配置沙箱后端后，智能体会获得：

* 所有标准文件系统工具（`ls`、`read_file`、`write_file`、`edit_file`、`delete`、`glob`、`grep`）。

* 可在沙箱里运行任意 Shell 命令的 `execute` 工具。

* 保护宿主系统的安全边界。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    subgraph Agent
        LLM --> Tools
        Tools --> LLM
    end

    Agent <-- backend protocol --> Sandbox

    subgraph Sandbox
        Filesystem
        Bash
        Dependencies
    end

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class LLM,Tools process
    class Filesystem,Bash,Dependencies output
```

## 为什么使用沙箱？ {#why-use-sandboxes}

沙箱用于保障安全。
智能体能在沙箱内执行任意代码、访问文件和使用网络，同时不会危及宿主系统、宿主文件或凭据。
智能体自主运行时，这种隔离至关重要。

沙箱尤其适用于以下场景：

* 编码智能体：自主运行的智能体可以使用 Shell 和 Git、克隆仓库（很多提供商有原生 Git API，例如 [Daytona 的 Git 操作](https://www.daytona.io/docs/en/git-operations/)），还可以运行 Docker-in-Docker，以执行构建和测试流水线。
* 数据分析智能体：在安全、隔离的环境中加载文件，安装 pandas、numpy 等数据分析库，执行统计计算，并生成 PowerPoint 演示文稿等成果。

> [!TIP]
>
> **在使用 Deep Agents Code？** Deep Agents Code 通过 `--sandbox` 标志内置沙箱支持。特定于 Deep Agents Code 的设置、标志（`--sandbox-id`、`--sandbox-setup`）和示例见[使用远程沙箱](https://docs.langchain.com/oss/deepagents/code/remote-sandboxes.md)。

> [!NOTE]
>
> **如果你在找 LangSmith 沙箱：** LangSmith 提供第一方托管沙箱，可以直接通过 LangSmith 界面或 SDK 使用，不需要第三方账号。有关托管沙箱资源、快照、服务 URL 或认证代理，请参阅 [LangSmith 沙箱](https://docs.langchain.com/langsmith/sandboxes.md)。

## 基本用法 {#basic-usage}

以下示例假设你已通过提供商 SDK 创建沙箱或开发环境，并配置好凭据。注册、身份验证及各提供商的生命周期细节见[可用的提供商](#available-providers)。

> [tab] LangSmith
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langsmith
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langsmith
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import LangSmithSandbox
> from langchain_anthropic import ChatAnthropic
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
> backend = LangSmithSandbox(sandbox=ls_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     client.delete_sandbox(ls_sandbox.name)
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/a022336f-76c4-48fb-8735-862935c21196/r)
> >
> > 打开此示例的公开 LangSmith 运行。

> [tab] Daytona
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-daytona
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-daytona
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from daytona import Daytona
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_daytona import DaytonaSandbox
>
> sandbox = Daytona().create()
> backend = DaytonaSandbox(sandbox=sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     sandbox.stop()
> ```
>
> > [card] [查看示例追踪记录](https://smith.langchain.com/public/afa1361d-fb53-4d32-93bc-7c2434dc438a/r)
> >
> > 打开此示例的公开 LangSmith 运行。

> [tab] E2B
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-e2b
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-e2b
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from e2b import Sandbox
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_e2b import E2BSandbox
>
> e2b_sandbox = Sandbox.create()
> backend = E2BSandbox(sandbox=e2b_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     e2b_sandbox.kill()
> ```

> [tab] Modal
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-modal
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-modal
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import modal
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_modal import ModalSandbox
>
> app = modal.App.lookup("your-app")
> modal_sandbox = modal.Sandbox.create(app=app)
> backend = ModalSandbox(sandbox=modal_sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     modal_sandbox.terminate()
> ```

> [tab] Runloop
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-runloop
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-runloop
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
>
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_runloop import RunloopSandbox
> from runloop_api_client import RunloopSDK
>
> client = RunloopSDK(bearer_token=os.environ["RUNLOOP_API_KEY"])
>
> devbox = client.devbox.create()
> backend = RunloopSandbox(devbox=devbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     devbox.shutdown()
> ```

> [tab] Vercel
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-vercel-sandbox
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-vercel-sandbox
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from langchain_anthropic import ChatAnthropic
> from langchain_vercel_sandbox import VercelSandbox
> from vercel.sandbox import Sandbox
>
> sandbox = Sandbox.create(runtime="python3.13")
> backend = VercelSandbox(sandbox=sandbox)
>
> agent = create_deep_agent(
>     model=ChatAnthropic(model="claude-sonnet-4-6"),
>     system_prompt="You are a Python coding assistant with sandbox access.",
>     backend=backend,
> )
>
> try:
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": "Create a small Python package and run pytest",
>                 }
>             ]
>         }
>     )
> finally:
>     sandbox.stop()
> ```

> [!TIP]
>
> [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-deepagents-sandboxes) 追踪记录会显示哪些 Shell 命令在沙箱中执行，以及智能体如何使用文件系统工具。请按[可观测性快速开始](https://docs.langchain.com/langsmith/observability-quickstart.md)设置追踪。有关托管沙箱，请参阅 [LangSmith 沙箱](https://docs.langchain.com/langsmith/sandboxes.md)。
>
> 也建议启用 [LangSmith Engine](https://docs.langchain.com/langsmith/engine.md)，监控追踪记录、发现问题并提出修复建议。

## 可用的提供商 {#available-providers}

各提供商的配置、身份验证和生命周期细节见[沙箱集成](https://docs.langchain.com/oss/python/integrations/sandboxes.md)。

## 生命周期与作用域 {#lifecycle-and-scoping}

大多数应用会为每个[线程](https://docs.langchain.com/langsmith/use-threads.md)分配一个沙箱（线程级），或让同一个[助手](https://docs.langchain.com/langsmith/assistants.md)的所有线程共用一个沙箱（助手级）。

沙箱在关闭前会持续占用资源并产生费用。不再需要时，请及时关闭。

完整的生命周期对比、异步[图工厂函数](https://docs.langchain.com/langsmith/graph-rebuild.md)说明、TTL 行为、Agent Server 配置及客户端示例，见“投入生产”中的[沙箱生命周期](https://docs.langchain.com/oss/python/deepagents/going-to-production#lifecycle)。

### 线程级（默认） {#thread-scoped-default}

每段对话都有独立的沙箱。第一次运行时创建，之后同一线程的轮次会复用它。当线程结束或沙箱 TTL 到期时，环境便会消失。请像下例一样用沙箱名称或元数据保存对应关系，确保每次运行都能查找到同一个沙箱。

> [!TIP]
>
> 如果用户可能暂时离开后再返回，请为沙箱设置 TTL，让提供商自动删除或归档闲置环境。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="google_genai:gemini-4-hydrogen",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="openai:gpt-6.1-sol",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="anthropic:claude-sonnet-5",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="openrouter:z-ai/glm-5.2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="fireworks:accounts/fireworks/models/glm-5p2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="baseten:zai-org/GLM-5.2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    thread_id = config["configurable"]["thread_id"]  # [!code highlight]
    sandbox_name = f"thread-{thread_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(
            name=sandbox_name,
            idle_ttl_seconds=3600,  # TTL: clean up when idle
        )
    return create_deep_agent(
        model="ollama:north-mini-code-1.0",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

### 助手级 {#assistant-scoped}

同一个助手的每个线程都会复用同一个沙箱。文件、已安装的软件包和克隆的仓库会跨对话保留。

> [!WARNING]
>
> 助手级沙箱会逐渐积累状态。请向沙箱提供商配置 TTL、定期通过快照重置环境，或实现清理逻辑，以免磁盘和内存占用无限增长。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="google_genai:gemini-4-hydrogen",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="openai:gpt-6.1-sol",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="anthropic:claude-sonnet-5",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="openrouter:z-ai/glm-5.2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="fireworks:accounts/fireworks/models/glm-5p2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="baseten:zai-org/GLM-5.2",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langchain_core.runnables import RunnableConfig
from langsmith.sandbox import SandboxClient

client = SandboxClient()


async def agent(config: RunnableConfig):
    assistant_id = config["configurable"]["assistant_id"]  # [!code highlight]
    sandbox_name = f"assistant-{assistant_id}"
    existing = [
        sb
        for sb in client.list_sandboxes()
        if getattr(sb, "name", None) == sandbox_name
    ]
    if existing:
        ls_sandbox = existing[0]
    else:
        ls_sandbox = client.create_sandbox(name=sandbox_name)
    return create_deep_agent(
        model="ollama:north-mini-code-1.0",
        backend=LangSmithSandbox(sandbox=ls_sandbox),
    )
```

如需在图工厂函数之外手动创建沙箱、运行命令和清理，请参阅[基本用法](#basic-usage)，以及[沙箱集成](https://docs.langchain.com/oss/python/integrations/sandboxes.md)中各提供商的 API。

## 集成模式 {#integration-patterns}

将智能体与沙箱结合时，可按智能体的运行位置选择两种架构。

### 智能体在沙箱内运行 {#agent-in-sandbox-pattern}

智能体在沙箱内运行，你通过网络与它通信。先构建一个预装智能体框架的 Docker 镜像或虚拟机镜像，再在沙箱中运行，并从外部连接以发送消息。

优点：

* ✅ 与本地开发环境高度一致。
* ✅ 智能体与运行环境紧密耦合。

取舍：

* 🔴 API 密钥必须保存在沙箱中，有安全风险。
* 🔴 更新时必须重新构建镜像。
* 🔴 需要通信基础设施，如 WebSocket 或 HTTP 层。

要在沙箱内运行智能体，先构建镜像并在其中安装 deepagents。

```dockerfile theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
FROM python:3.11
RUN pip install deepagents-code
```

随后在沙箱中运行智能体。
要使用沙箱内的智能体，还需要额外配备通信基础设施，处理应用与沙箱内智能体之间的通信。

### 把沙箱作为工具使用 {#sandbox-as-tool-pattern}

智能体在本机或服务器上运行。需要执行代码时，它调用 `execute`、`read_file` 或 `write_file` 等沙箱工具。这些工具再通过提供商的 API 在远程沙箱里执行操作。

优点：

* ✅ 更新智能体代码立即生效，不必重新构建镜像。
* ✅ 更明确地分离智能体状态和执行环境。
  * API 密钥保留在沙箱外。
  * 沙箱故障不会导致智能体状态丢失。
  * 可以在多个沙箱中并行运行任务。
* ✅ 只为实际执行时间付费。

取舍：

* 🔴 每次调用执行工具都会产生网络延迟。

```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="google_genai:gemini-4-hydrogen",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="openai:gpt-6.1-sol",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="anthropic:claude-sonnet-5",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="openrouter:z-ai/glm-5.2",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="fireworks:accounts/fireworks/models/glm-5p2",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="baseten:zai-org/GLM-5.2",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import create_deep_agent
from deepagents.backends.langsmith import LangSmithSandbox
from langsmith.sandbox import SandboxClient

client = SandboxClient()
ls_sandbox = client.create_sandbox()
backend = LangSmithSandbox(sandbox=ls_sandbox)

agent = create_deep_agent(
    model="ollama:north-mini-code-1.0",
    backend=backend,
    system_prompt="You are a coding assistant with sandbox access. You can create and run code in the sandbox.",
)

try:
    result = agent.invoke(
        {
            "messages": [
                {
                    "role": "user",
                    "content": "Create a hello world Python script and run it",
                }
            ]
        }
    )
    print(result["messages"][-1].content)
finally:
    client.delete_sandbox(ls_sandbox.name)
```

<Card title="查看示例追踪记录" href="https://smith.langchain.com/public/6ba53655-7a96-49d4-b1a3-b2434b056916/r" icon="external-link" rich>
打开此示例的公开 LangSmith 运行。
</Card>

本文档中的示例采用“把沙箱作为工具使用”的模式。
如果提供商的 SDK 能处理通信层，且希望生产环境与本地开发保持一致，请选择在沙箱内运行智能体。
如果需要快速迭代智能体逻辑、将 API 密钥留在沙箱外，或希望更清楚地划分职责，请把沙箱作为工具使用。

## 沙箱的工作原理 {#how-sandboxes-work}

### 隔离边界 {#isolation-boundaries}

所有沙箱提供商都会保护宿主系统，避免受到智能体文件系统或 Shell 操作的影响。智能体不能读取本地文件、访问宿主机的环境变量或干扰其他进程。但仅凭沙箱**无法**防御：

* **上下文注入**：攻击者若能控制智能体的部分输入，就能诱导它在沙箱中运行任意命令。沙箱与宿主隔离，但智能体仍能在沙箱内自由操作。
* **通过网络外泄数据**：除非阻止网络访问，否则被注入恶意上下文的智能体可以通过 HTTP 或 DNS 将数据发出沙箱。有些提供商支持屏蔽网络访问，例如 Modal 的 `blockNetwork: true`。

密钥处理与风险缓解方法见[安全注意事项](#security-considerations)。

### `execute` 方法 {#the-execute-method}

沙箱后端的架构很简单：提供商唯一必须实现的方法是 `execute()`，用于执行 Shell 命令并返回输出。

[`BaseSandbox`](https://reference.langchain.com/python/deepagents/backends/sandbox/BaseSandbox) 基类基于 `execute()` 实现其他所有文件操作（`read`、`write`、`edit`、`delete`、`ls`、`glob`、`grep`）。基类构造脚本，再用 `execute()` 在沙箱内运行脚本。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph TB
    subgraph "Agent tools"
        Tools["ls, read_file, ..."]
        execute
    end

    BaseSandbox["BaseSandbox<br/>(uses execute)"] --> Tools
    execute_method["execute()"] --> BaseSandbox
    execute_method --> execute
    Provider["Provider SDK"] --> execute_method

    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900

    class Tools,execute process
    class BaseSandbox,execute_method process
    class Provider trigger
```

这种设计意味着：

* **添加新提供商很简单。** 实现 `execute()` 即可，其余由基类处理。
* **`execute` 工具仅在满足条件时提供。** 每次调用模型时，运行框架会检查后端是否实现 [`SandboxBackendProtocol`](https://reference.langchain.com/python/deepagents/backends/protocol/SandboxBackendProtocol)。如果未实现，就会过滤掉该工具，智能体不会看到它。

智能体调用 `execute` 时，传入 `command` 字符串，收到合并后的标准输出和标准错误、退出码，以及输出过大时的截断提示。

也可以在应用程序代码中直接调用后端的 `execute()` 方法。

> [tab] LangSmith
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents.backends.langsmith import LangSmithSandbox
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
> backend = LangSmithSandbox(sandbox=ls_sandbox)
>
> result = backend.execute("python --version")
> print(result.output)
> ```

> [tab] AgentCore
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-agentcore-codeinterpreter
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-agentcore-codeinterpreter
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from bedrock_agentcore.tools.code_interpreter_client import CodeInterpreter
>
> from langchain_agentcore_codeinterpreter import AgentCoreSandbox
>
> interpreter = CodeInterpreter(region="us-west-2")
> interpreter.start()
>
> backend = AgentCoreSandbox(interpreter=interpreter)
>
> try:
>     result = backend.execute("python3 --version")
>     print(result.output)
> finally:
>     interpreter.stop()
> ```

> [tab] Databricks
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from databricks.sdk import WorkspaceClient
>
> from databricks_langchain import DatabricksSandbox
>
> client = WorkspaceClient()
> backend = DatabricksSandbox(client, "sandboxes/my-sandbox")
>
> result = backend.execute("python --version")
> print(result.output)
> ```

> [tab] Daytona
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-daytona
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-daytona
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from daytona import Daytona
>
> from langchain_daytona import DaytonaSandbox
>
> sandbox = Daytona().create()
> backend = DaytonaSandbox(sandbox=sandbox)
>
> result = backend.execute("python --version")
> print(result.output)
> ```

> [tab] E2B
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-e2b
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-e2b
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from e2b import Sandbox
> from langchain_e2b import E2BSandbox
>
> e2b_sandbox = Sandbox.create()
> sandbox = E2BSandbox(sandbox=e2b_sandbox)
>
> try:
>     result = sandbox.execute("python --version")
>     print(result.output)
> finally:
>     e2b_sandbox.kill()
> ```

> [tab] Modal
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import modal
>
> from langchain_modal import ModalSandbox
>
> app = modal.App.lookup("your-app")
> modal_sandbox = modal.Sandbox.create(app=app)
> backend = ModalSandbox(sandbox=modal_sandbox)
>
> result = backend.execute("python --version")
> print(result.output)
> ```

> [tab] NVIDIA OpenShell
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-nvidia-openshell
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-nvidia-openshell
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import openshell
>
> from langchain_nvidia_openshell import OpenShellSandbox
>
> with openshell.Sandbox(delete_on_exit=True) as sandbox:
>     backend = OpenShellSandbox(sandbox=sandbox)
>
>     result = backend.execute("python3 --version")
>     print(result.output)
> ```

> [tab] Runloop
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-runloop
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-runloop
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from runloop_api_client import RunloopSDK
>
> from langchain_runloop import RunloopSandbox
>
> api_key = "..."
> client = RunloopSDK(bearer_token=api_key)
>
> devbox = client.devbox.create()
> backend = RunloopSandbox(devbox=devbox)
>
> try:
>     result = backend.execute("python --version")
>     print(result.output)
> finally:
>     devbox.shutdown()
> ```

> [tab] Vercel
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-vercel-sandbox
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-vercel-sandbox
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from vercel.sandbox import Sandbox
>
> from langchain_vercel_sandbox import VercelSandbox
>
> sandbox = Sandbox.create(runtime="python3.13")
> backend = VercelSandbox(sandbox=sandbox)
>
> try:
>     result = backend.execute("python --version")
>     print(result.output)
> finally:
>     sandbox.stop()
> ```

例如：

```
4
[Command succeeded with exit code 0]
```

```
bash: foobar: command not found
[Command failed with exit code 127]
```

如果一条命令产生的输出很大，结果会自动写入文件，并提示智能体通过 `read_file` 分段读取，以免超出上下文窗口。

### 文件访问的两个层次 {#two-planes-of-file-access}

文件进出沙箱有两种不同方式，需要理解各自适用的场景：

**智能体文件系统工具**：`read_file`、`write_file`、`edit_file`、`delete`、`ls`、`glob`、`grep` 和 `execute` 是 LLM 在运行期间调用的工具。这些工具通过沙箱内的 `execute()` 执行。智能体可以在完成任务的过程中读取代码、写入文件和运行命令。

**文件传输 API**：应用代码调用 `uploadFiles()` 和 `downloadFiles()` 方法。它们通过提供商的原生文件传输 API 在宿主环境与沙箱间移动文件，不使用 Shell 命令。主要用于：

* **准备沙箱**：智能体运行前放入源代码、配置或数据。
* **取回产物**：智能体完成后，取回生成的代码、构建输出或报告。
* **预先放入智能体需要的依赖项**。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    subgraph "Your application"
        App[Application code]
    end

    subgraph "Agent"
        LLM --> Tools["read_file, write_file, ..."]
        Tools --> LLM
    end

    subgraph "Sandbox"
        FS[Filesystem]
    end

    App -- "Provider API" --> FS
    Tools -- "execute()" --> FS

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef output fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class App trigger
    class LLM,Tools process
    class FS output
```

## 操作文件 {#working-with-files}

deepagents 的沙箱后端支持文件传输 API，用于在应用程序和沙箱之间移动文件。

### 为沙箱放入初始内容 {#seeding-the-sandbox}

智能体运行前，用 `upload_files()` 写入沙箱。路径必须是绝对路径，内容必须是 `bytes`：

> [tab] LangSmith
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents.backends.langsmith import LangSmithSandbox
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
> backend = LangSmithSandbox(sandbox=ls_sandbox)
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

> [tab] AgentCore
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-agentcore-codeinterpreter
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-agentcore-codeinterpreter
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from bedrock_agentcore.tools.code_interpreter_client import CodeInterpreter
>
> from langchain_agentcore_codeinterpreter import AgentCoreSandbox
>
> interpreter = CodeInterpreter(region="us-west-2")
> interpreter.start()
>
> backend = AgentCoreSandbox(interpreter=interpreter)
>
> backend.upload_files(
>     [
>         ("hello.py", b"print('Hello')\n"),
>         ("data.csv", b"name,value\na,1\nb,2\n"),
>     ]
> )
> ```

> [tab] Databricks
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from databricks.sdk import WorkspaceClient
>
> from databricks_langchain import DatabricksSandbox
>
> client = WorkspaceClient()
> backend = DatabricksSandbox(client, "sandboxes/my-sandbox")
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

> [tab] Daytona
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-daytona
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-daytona
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from daytona import Daytona
>
> from langchain_daytona import DaytonaSandbox
>
> sandbox = Daytona().create()
> backend = DaytonaSandbox(sandbox=sandbox)
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

> [tab] E2B
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-e2b
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-e2b
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from e2b import Sandbox
> from langchain_e2b import E2BSandbox
>
> e2b_sandbox = Sandbox.create()
> sandbox = E2BSandbox(sandbox=e2b_sandbox)
>
> try:
>     sandbox.upload_files(
>         [
>             ("/src/index.py", b"print('Hello')\n"),
>             ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>         ]
>     )
> finally:
>     e2b_sandbox.kill()
> ```

> [tab] Modal
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import modal
>
> from langchain_modal import ModalSandbox
>
> app = modal.App.lookup("your-app")
> modal_sandbox = modal.Sandbox.create(app=app)
> backend = ModalSandbox(sandbox=modal_sandbox)
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

> [tab] Runloop
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-runloop
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-runloop
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from runloop_api_client import RunloopSDK
>
> from langchain_runloop import RunloopSandbox
>
> api_key = "..."
> client = RunloopSDK(bearer_token=api_key)
>
> devbox = client.devbox.create()
> backend = RunloopSandbox(devbox=devbox)
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

> [tab] Vercel
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-vercel-sandbox
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-vercel-sandbox
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from vercel.sandbox import Sandbox
>
> from langchain_vercel_sandbox import VercelSandbox
>
> sandbox = Sandbox.create(runtime="python3.13")
> backend = VercelSandbox(sandbox=sandbox)
>
> backend.upload_files(
>     [
>         ("/src/index.py", b"print('Hello')\n"),
>         ("/pyproject.toml", b"[project]\nname = 'my-app'\n"),
>     ]
> )
> ```

### 取回产物 {#retrieving-artifacts}

智能体完成后，通过 `download_files()` 从沙箱取回文件：

> [tab] LangSmith
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents.backends.langsmith import LangSmithSandbox
> from langsmith.sandbox import SandboxClient
>
> client = SandboxClient()
> ls_sandbox = client.create_sandbox()
> backend = LangSmithSandbox(sandbox=ls_sandbox)
>
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [tab] AgentCore
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-agentcore-codeinterpreter
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-agentcore-codeinterpreter
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from bedrock_agentcore.tools.code_interpreter_client import CodeInterpreter
>
> from langchain_agentcore_codeinterpreter import AgentCoreSandbox
>
> interpreter = CodeInterpreter(region="us-west-2")
> interpreter.start()
>
> backend = AgentCoreSandbox(interpreter=interpreter)
>
> results = backend.download_files(["hello.py"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
>
> interpreter.stop()
> ```

> [tab] Databricks
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add 'databricks-langchain[deepagents]>=0.22.0'
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from databricks.sdk import WorkspaceClient
>
> from databricks_langchain import DatabricksSandbox
>
> client = WorkspaceClient()
> backend = DatabricksSandbox(client, "sandboxes/my-sandbox")
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [tab] Daytona
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-daytona
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-daytona
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from daytona import Daytona
>
> from langchain_daytona import DaytonaSandbox
>
> sandbox = Daytona().create()
> backend = DaytonaSandbox(sandbox=sandbox)
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [tab] E2B
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-e2b
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-e2b
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from e2b import Sandbox
> from langchain_e2b import E2BSandbox
>
> e2b_sandbox = Sandbox.create()
> sandbox = E2BSandbox(sandbox=e2b_sandbox)
>
> try:
>     results = sandbox.download_files(["/src/index.py", "/output.txt"])
>     for result in results:
>         if result.content is not None:
>             print(f"{result.path}: {result.content.decode()}")
>         else:
>             print(f"Failed to download {result.path}: {result.error}")
> finally:
>     e2b_sandbox.kill()
> ```

> [tab] Modal
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import modal
>
> from langchain_modal import ModalSandbox
>
> app = modal.App.lookup("your-app")
> modal_sandbox = modal.Sandbox.create(app=app)
> backend = ModalSandbox(sandbox=modal_sandbox)
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [tab] Runloop
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-runloop
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-runloop
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from runloop_api_client import RunloopSDK
>
> from langchain_runloop import RunloopSandbox
>
> api_key = "..."
> client = RunloopSDK(bearer_token=api_key)
>
> devbox = client.devbox.create()
> backend = RunloopSandbox(devbox=devbox)
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [tab] Vercel
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install langchain-vercel-sandbox
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add langchain-vercel-sandbox
> ```
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from vercel.sandbox import Sandbox
>
> from langchain_vercel_sandbox import VercelSandbox
>
> sandbox = Sandbox.create(runtime="python3.13")
> backend = VercelSandbox(sandbox=sandbox)
>
> results = backend.download_files(["/src/index.py", "/output.txt"])
> for result in results:
>     if result.content is not None:
>         print(f"{result.path}: {result.content.decode()}")
>     else:
>         print(f"Failed to download {result.path}: {result.error}")
> ```

> [!NOTE]
>
> 在沙箱内，智能体使用文件系统工具（`read_file`、`write_file`）。`upload_files` 和 `download_files` 方法则由应用代码调用，用于跨越宿主机与沙箱之间的边界传输文件。

## 安全注意事项 {#security-considerations}

沙箱将代码执行与宿主系统隔离，但不能防御**上下文注入**。攻击者如果控制了智能体的部分输入，就可能诱导它在沙箱内部读文件、运行命令或向外传输数据。因此，把凭据放在沙箱里尤其危险。

> [!WARNING]
>
> **不要把密钥放在沙箱里。** 如果通过环境变量、挂载文件或 `secrets` 选项将 API 密钥、令牌、数据库凭据等注入沙箱，被恶意上下文影响的智能体就可以读取并外传它们。即使是短期或限权凭据也一样，只要智能体能访问，攻击者就有机会获取。

### 安全地管理密钥 {#handling-secrets-safely}

如果智能体需要调用经过身份验证的 API 或访问受保护的资源，可以采用两种方法：

1. **让密钥留在沙箱外的工具里。** 定义在宿主环境而非沙箱中运行的工具，并在宿主环境中完成身份验证。智能体按名称调用工具，但看不到凭据。这是推荐做法。

2. **使用可注入凭据的网络代理。** 有些沙箱提供商支持代理拦截沙箱发出的 HTTP 请求，先附加凭据（例如 `Authorization` 请求头），然后再转发。智能体只需向 URL 发送普通请求，看不到密钥。目前并非所有提供商都支持这一方法。

> [!WARNING]
>
> 如果确实必须将密钥放入沙箱（不推荐），请采取以下预防措施：
>
> * 对**所有**工具调用启用[人在回路](https://docs.langchain.com/oss/python/deepagents/human-in-the-loop.md)审批，而不仅仅是敏感工具。
> * 阻止或限制沙箱的网络访问，减少数据外泄的路径。
> * 使用权限范围尽可能小、有效期尽可能短的凭据。
> * 监控沙箱网络流量，检查异常的出站请求。
>
> 即使加上这些措施，此变通方法仍不安全。足够复杂的上下文注入仍可能绕过输出过滤和人工审核。

### 通用最佳实践 {#general-best-practices}

* 应用根据沙箱输出采取行动前，先审查输出。
* 不需要网络时，阻止沙箱访问网络。
* 利用[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)过滤或遮蔽工具输出中的敏感内容。
* 将沙箱里生成的一切内容视为不受信任的输入。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/sandboxes.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
