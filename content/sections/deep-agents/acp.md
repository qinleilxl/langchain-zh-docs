---
title: "Agent Client Protocol (ACP)"
titleZh: "智能体客户端协议（ACP）"
source: "https://docs.langchain.com/oss/python/deepagents/acp"
descriptionZh: "通过智能体客户端协议（ACP）提供 Deep Agents，以集成代码编辑器和 IDE。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 智能体客户端协议（ACP）

> 通过智能体客户端协议（ACP）提供 Deep Agents，以集成代码编辑器和 IDE。

[智能体客户端协议（ACP）](https://agentclientprotocol.com/get-started/introduction)为编码智能体与代码编辑器或 IDE 之间的通信提供了标准。
使用 ACP 协议，你可以在任何兼容的客户端中使用自定义深度智能体，让代码编辑器提供项目上下文并接收丰富的更新信息。

> [!NOTE]
>
> ACP 用于集成智能体和编辑器。如果想让智能体调用由外部服务器托管的工具，请参阅[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)。

## 快速开始 {#quickstart}

安装 ACP 集成包：

> [tab] pip
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install deepagents-acp
> ```

> [tab] uv
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add deepagents-acp
> ```

接着通过 ACP 提供一个深度智能体。

这会以 stdio 模式启动 ACP 服务器，从标准输入读取请求，并向标准输出写入响应。实际使用中，通常由 ACP 客户端（例如你的编辑器）运行这条启动命令，再通过 stdio 与服务器通信。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="google_genai:gemini-4-hydrogen",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="openai:gpt-6.1-sol",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="anthropic:claude-sonnet-5",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="openrouter:z-ai/glm-5.2",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="fireworks:accounts/fireworks/models/glm-5p2",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="baseten:zai-org/GLM-5.2",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from acp import run_agent
> from deepagents import create_deep_agent
> from langgraph.checkpoint.memory import MemorySaver
>
> from deepagents_acp.server import AgentServerACP
>
>
> async def main() -> None:
>     agent = create_deep_agent(
>         model="ollama:north-mini-code-1.0",
>         # You can customize your deep agent here: set a custom prompt,
>         # add your own tools, attach middleware, or compose subagents.
>         system_prompt="You are a helpful coding assistant",
>         checkpointer=MemorySaver(),
>     )
>
>     server = AgentServerACP(agent)
>     await run_agent(server)
>
> if __name__ == "__main__":
>     asyncio.run(main())
> ```

<Card title="编码智能体示例" href="https://github.com/langchain-ai/deepagents/blob/main/libs/acp/examples/demo_agent.py" icon="terminal" rich>
`deepagents-acp` 包带有一个具备文件系统和 Shell 能力的示例编码智能体，可以直接运行。
</Card>

## 客户端 {#clients}

只要能运行 ACP 智能体服务器，就能使用深度智能体。常见的 ACP 客户端包括：

* [Zed](https://zed.dev/docs/ai/external-agents)
* [JetBrains 的 IDE](https://www.jetbrains.com/help/ai-assistant/acp.html)
* Visual Studio Code（通过 [vscode-acp](https://github.com/formulahendry/vscode-acp)）
* Neovim（通过兼容 ACP 的插件）

### Zed 编辑器 {#zed}

`deepagents` 仓库包含[示例 ACP 入口](https://github.com/langchain-ai/deepagents/blob/main/libs/acp/run_demo_agent.sh)，可在 [Zed](https://zed.dev/docs/ai/external-agents) 中注册：

1. 克隆 `deepagents` 仓库并安装依赖：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
git clone https://github.com/langchain-ai/deepagents.git
cd deepagents/libs/acp
uv sync --all-groups
chmod +x run_demo_agent.sh
```

2. 为示例智能体配置凭据：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
cp .env.example .env
```

接着在 `.env` 中设置 `ANTHROPIC_API_KEY`。

3. 在 Zed 的 `settings.json` 中配置 ACP 智能体服务器的启动命令：

```json theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{
  "agent_servers": {
    "DeepAgents": {
      "type": "custom",
      "command": "/your/absolute/path/to/deepagents/libs/acp/run_demo_agent.sh"
    }
  }
}
```

4. 打开 Zed 的 Agents 面板，启动一个 Deep Agents 线程。

### Toad 工具 {#toad}

如果想把 ACP 智能体服务器用作本地开发工具，可以用 [Toad](https://github.com/batrachianai/toad) 管理进程。

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv tool install -U batrachian-toad

toad acp "python path/to/your_server.py" .
# or
toad acp "uv run python path/to/your_server.py" .
```

> [!NOTE]
>
> 协议细节和受支持的编辑器见上游 ACP 文档：
>
> * 简介：[https://agentclientprotocol.com/get-started/introduction](https://agentclientprotocol.com/get-started/introduction)
> * 客户端及编辑器：[https://agentclientprotocol.com/get-started/clients](https://agentclientprotocol.com/get-started/clients)

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/acp.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
