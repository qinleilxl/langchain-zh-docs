---
title: "Tools"
titleZh: "工具"
source: "https://docs.langchain.com/oss/python/deepagents/tools"
descriptionZh: "将 Deep Agents 连接到自定义函数、API、数据库和任意 MCP 服务器。"
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 工具

> 将 Deep Agents 连接到自定义函数、API、数据库和任意 MCP 服务器。

Deep Agents 可调用你定义的任何工具、任意 [LangChain 工具](https://docs.langchain.com/oss/python/langchain/tools.md)，以及任意 [MCP 服务器](#mcp-tools)提供的工具。
在 `create_deep_agent` 的 `tools=` 参数中传入这些工具。它们与用于文件管理、派生子智能体的[框架内置工具](https://docs.langchain.com/oss/python/deepagents/overview.md#execution-environment)一同使用。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     tools=[search, fetch_url, run_query],
> )
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
>
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     tools=[search, fetch_url, run_query],
> )
> ```

## 自定义工具 {#custom-tools}

将任何可调用对象直接传给 `tools=`，例如普通函数、由 LangChain `@tool` 装饰的函数或工具字典。
Deep Agents 根据函数签名和文档字符串推导工具模式，因此多数情况下无需另外定义模式。

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="google_genai:gemini-4-hydrogen",
>     tools=[internet_search],
> )
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="openai:gpt-6.1-sol",
>     tools=[internet_search],
> )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="anthropic:claude-sonnet-5",
>     tools=[internet_search],
> )
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="openrouter:z-ai/glm-5.2",
>     tools=[internet_search],
> )
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="fireworks:accounts/fireworks/models/glm-5p2",
>     tools=[internet_search],
> )
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="baseten:zai-org/GLM-5.2",
>     tools=[internet_search],
> )
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Literal
> from tavily import TavilyClient
> from deepagents import create_deep_agent
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def internet_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news", "finance"] = "general",
>     include_raw_content: bool = False,
> ):
>     """Run a web search"""
>     return tavily_client.search(
>         query,
>         max_results=max_results,
>         include_raw_content=include_raw_content,
>         topic=topic,
>     )
>
>
> agent = create_deep_agent(
>     model="ollama:north-mini-code-1.0",
>     tools=[internet_search],
> )
> ```

有关如何定义和使用 LangChain 工具的完整说明，包括工具字典、`StructuredTool`、返回类型和错误处理等，见[工具](https://docs.langchain.com/oss/python/langchain/tools.md)。

## MCP 工具 {#mcp-tools}

> [!NOTE]
>
> Deep Agents 完整支持[模型上下文协议（MCP）](https://docs.langchain.com/oss/python/langchain/mcp.md)，这是让智能体连接外部服务的开放标准。你可以从任意 MCP 服务器加载工具，并直接传给 `create_deep_agent`。

MCP 是开放协议，智能体可使用标准接口连接不断扩展的服务端生态，包括数据库、API、文件系统和浏览器等。无需为每种服务编写集成代码，只要让 Deep Agents 连接 MCP 服务器，就能获得该服务器公开的所有工具。

安装 LangChain 时带上 `mcp` 可选依赖，即可连接到 MCP 服务器：

> [tab] pip
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install "langchain[mcp]"
> ```

> [tab] uv
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[mcp]"
> ```

> [tab] Google
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="google_genai:gemini-4-hydrogen",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] OpenAI
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="openai:gpt-6.1-sol",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] Anthropic
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="anthropic:claude-sonnet-5",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] OpenRouter
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="openrouter:z-ai/glm-5.2",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] Fireworks
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="fireworks:accounts/fireworks/models/glm-5p2",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] Baseten
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="baseten:zai-org/GLM-5.2",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

> [tab] Ollama
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import asyncio
>
> from deepagents import create_deep_agent
> from langchain.mcp import MCPAdapter
>
>
> async def main():
>     config = {"mcpServers": {"my_server": {"url": "http://localhost:8000/mcp"}}}
>     async with MCPAdapter(config) as adapter:
>         tools = await adapter.list_tools()
>         agent = create_deep_agent(
>             model="ollama:north-mini-code-1.0",
>             tools=tools,
>         )
>         await agent.ainvoke(
>             {
>                 "messages": [
>                     {"role": "user", "content": "Use the MCP server to help me."}
>                 ]
>             },
>             config={"configurable": {"thread_id": "1"}},
>         )
> ```

关于 stdio 服务器、OAuth 身份验证、工具筛选和有状态会话等详细配置选项，请查看完整的 [MCP 指南](https://docs.langchain.com/oss/python/langchain/mcp.md)。

## 框架内置工具 {#built-in-harness-tools}

除了你提供的工具，每个深度智能体还自带以下框架工具：

| 工具 | 说明 |
| - | - |
| `ls` | 列出目录中的文件。 |
| `read_file` | 读取文件内容，支持分页和多模态。 |
| `write_file` | 创建新文件或覆盖已有文件。 |
| `edit_file` | 在文件中执行精确的字符串替换。 |
| `delete` | 删除单个文件，或递归删除目录及其中内容。`delete` 工具要求 `deepagents>=0.7`。 |
| `glob` | 查找与 Glob 模式匹配的文件。 |
| `grep` | 搜索文件内容。 |
| `execute` | 运行 Shell 命令，只适用于沙盒后端。 |
| `task` | 派生子智能体来处理委派的任务。 |

如需通过 `write_todos` 添加结构化任务规划，请启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)。参见[任务规划](https://docs.langchain.com/oss/python/deepagents/overview.md#task-planning)。

每项内置工具的完整功能说明见[框架概览](https://docs.langchain.com/oss/python/deepagents/overview.md#execution-environment)。

## 多模态工具输出 {#multimodal-tool-outputs}

当所选模型支持多模态工具结果时，自定义工具可返回纯文本或[标准内容块](https://docs.langchain.com/oss/python/langchain/messages.md#standard-content-blocks)，包括文本、图像、音频、视频和文件。内置的 `read_file` 工具也会为受支持的非文本文件类型返回多模态内容块。

如果只有文本结果，返回字符串；如果结果包含文本和媒体，或有交错的多模态输出，则返回有序的内容块列表。示例和上下文压缩注意事项见[多模态](https://docs.langchain.com/oss/python/deepagents/multimodal.md)和[工具返回值](https://docs.langchain.com/oss/python/langchain/tools.md#return-multimodal-content)。

***

[通过 MCP 将此文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，让它实时查询答案。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/tools.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
