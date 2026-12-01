---
title: Build a deep research agent
titleZh: 构建深度研究智能体
source: https://docs.langchain.com/oss/python/deepagents/deep-research
status: translated
descriptionZh: 使用 Managed Deep Agents 或 Deep Agents SDK，构建能将研究任务委派给子智能体的多步骤网页调研智能体。
---

# 构建深度研究智能体

## 概览 {#overview}

本指南展示如何用 [Deep Agents](/oss/python/deepagents/overview) 构建多步骤网页调研智能体。智能体把研究问题分解成具体任务，委派给专业子智能体，再将发现整理成完整报告。

构建完成后，智能体会：

1. 使用按需启用的待办事项中间件规划研究。
2. 将具体研究任务委派给上下文相互隔离的子智能体。
3. 在收集信息时评估检索结果，规划后续步骤。
4. 汇总发现并给出准确引用，撰写最终报告。

所创建的子智能体使用 Tavily 搜索网页，并获取完整页面内容进行分析。

### 核心概念 {#key-concepts}

本教程涉及：

- 使用[子智能体](/oss/python/deepagents/subagents)开展上下文隔离的并行研究。
- 用于网页搜索的自定义[工具](/oss/python/langchain/tools)。
- 使用按需启用的[规划工具](/oss/python/deepagents/overview#task-planning)进行多步骤规划。

## 前置条件 {#prerequisites}

需要以下服务的 API 密钥：

- Anthropic（Claude）或 Google（Gemini）。
- [Tavily](https://www.tavily.com/)，用于网页搜索，可选，免费方案即可。
- [LangSmith](https://smith.langchain.com?utm_source=docs&utm_medium=cta&utm_campaign=langsmith-signup&utm_content=oss-deepagents-deep-research)，用于跟踪轨迹。使用 SDK 时可选；使用 Managed Deep Agents 时必需。

## 选择构建方式 {#choose-your-path}

可以使用 [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview) 或 Deep Agents SDK。前者可部署智能体，无需管理基础设施。后者使用同一套 Deep Agents 能力，并提供最大的灵活性；你可以自己托管智能体，或者运行自定义 [Agent Server](/langsmith/deployment)。

> [tab] Managed Deep Agents
>
> > [!NOTE]
> >
> > Managed Deep Agents 在 [LangSmith Cloud](/langsmith/cloud) 和[自有云（BYOC）](/langsmith/byoc)上处于[公开测试阶段](/langsmith/release-stages)。对于 BYOC，请使用 Managed Deep Agents CLI 和 SDK v0.10 或更高版本。
>
> ### 准备工作 {#setup}
>
> 继续之前，需要：
>
> - Python 和 `uv`。
> - 所选模型提供商的 API 密钥。
>
> **1. 创建项目**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uvx --from managed-deepagents mda init deep-research
> cd deep-research
> ```
>
> **2. 添加 API 密钥**
>
> 将模型提供商密钥、Tavily 密钥和 LangSmith API 密钥加入 `.env`：
>
> > [tab] Claude
> >
> > ```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > ANTHROPIC_API_KEY=<ANTHROPIC_API_KEY>
> > TAVILY_API_KEY=<TAVILY_API_KEY>
> > LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
> > ```
>
> > [tab] Gemini
> >
> > ```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > GOOGLE_API_KEY=<GOOGLE_API_KEY>
> > TAVILY_API_KEY=<TAVILY_API_KEY>
> > LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
> > ```
>
> > [!WARNING]
> >
> > 不要把 `.env` 文件提交到版本控制。文件包含密钥。
>
> **3. 安装搜索依赖**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add tavily-python httpx markdownify
> ```
>
> ### 构建智能体 {#build-the-agent}
>
> **1. 添加工具**
>
> 创建自定义搜索工具。`tavily_search` 用 Tavily 查找 URL，再获取完整网页内容，让智能体分析原文，而非只依赖摘要。
>
> 创建 `tools/search.py`：
>
> ```python tools/search.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Annotated, Literal
>
> import httpx
> from langchain.tools import InjectedToolArg, tool
> from markdownify import markdownify
> from tavily import TavilyClient
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def fetch_webpage_content(url: str, timeout: float = 10.0) -> str:
>     """Fetch webpage and convert HTML to markdown."""
>     headers = {
>         "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
>     }
>     try:
>         response = httpx.get(url, headers=headers, timeout=timeout)
>         response.raise_for_status()
>         return markdownify(response.text)
>     except Exception as e:
>         return f"Error fetching {url}: {e!s}"
>
>
> @tool(parse_docstring=True)
> def tavily_search(
>     query: str,
>     max_results: Annotated[int, InjectedToolArg] = 1,
>     topic: Annotated[
>         Literal["general", "news", "finance"], InjectedToolArg
>     ] = "general",
> ) -> str:
>     """Search the web for information on a given query.
>
>     Uses Tavily to discover relevant URLs, then fetches and returns full webpage content as markdown.
>
>     Args:
>         query: Search query to execute
>         max_results: Maximum number of results to return (default: 1)
>         topic: Topic filter - 'general', 'news', or 'finance' (default: 'general')
>
>     Returns:
>         Formatted search results with full webpage content
>     """
>     search_results = tavily_client.search(
>         query,
>         max_results=max_results,
>         topic=topic,
>     )
>     result_texts = []
>     for result in search_results.get("results", []):
>         url = result["url"]
>         title = result["title"]
>         content = fetch_webpage_content(url)
>         result_texts.append(f"## {title}\n**URL:** {url}\n\n{content}\n---")
>
>     return f"Found {len(result_texts)} result(s) for '{query}':\n\n" + "\n".join(
>         result_texts
>     )
> ```
>
> **2. 添加编排指令**
>
> 将研究流程和子智能体协调说明写入 `instructions.md`。Managed Deep Agents 会将此文件用作编排智能体的系统提示词：
>
> ```markdown instructions.md expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Research Workflow
>
> Follow this workflow for all research requests:
>
> 1. **Plan**: Create a todo list with write_todos to break down the research into focused tasks
> 2. **Save the request**: Use write_file() to save the user's research question to `/research_request.md`
> 3. **Research**: Delegate research tasks to sub-agents using the task() tool - ALWAYS use sub-agents for research, never conduct research yourself
> 4. **Synthesize**: Review all sub-agent findings and consolidate citations (each unique URL gets one number across all findings)
> 5. **Write Report**: Write a comprehensive final report to `/final_report.md` (see Report Writing Guidelines below)
> 6. **Verify**: Read `/research_request.md` and confirm you've addressed all aspects with proper citations and structure
>
> ## Research Planning Guidelines
> - Batch similar research tasks into a single TODO to minimize overhead
> - For simple fact-finding questions, use 1 sub-agent
> - For comparisons or multi-faceted topics, delegate to multiple parallel sub-agents
> - Each sub-agent should research one specific aspect and return findings
>
> ## Report Writing Guidelines
>
> When writing the final report to `/final_report.md`, follow these structure patterns:
>
> **For comparisons:**
> 1. Introduction
> 2. Overview of topic A
> 3. Overview of topic B
> 4. Detailed comparison
> 5. Conclusion
>
> **For lists/rankings:**
> Simply list items with details - no introduction needed:
> 1. Item 1 with explanation
> 2. Item 2 with explanation
> 3. Item 3 with explanation
>
> **For summaries/overviews:**
> 1. Overview of topic
> 2. Key concept 1
> 3. Key concept 2
> 4. Key concept 3
> 5. Conclusion
>
> **General guidelines:**
> - Use clear section headings (## for sections, ### for subsections)
> - Write in paragraph form by default - be text-heavy, not just bullet points
> - Do NOT use self-referential language ("I found...", "I researched...")
> - Write as a professional report without meta-commentary
> - Each section should be comprehensive and detailed
> - Use bullet points only when listing is more appropriate than prose
>
> **Citation format:**
> - Cite sources inline using [1], [2], [3] format
> - Assign each unique URL a single citation number across ALL sub-agent findings
> - End report with ### Sources section listing each numbered source
> - Number sources sequentially without gaps (1,2,3,4...)
> - Format: [1] Source Title: URL (each on separate line for proper list rendering)
> - Example:
>
>  Some important finding [1]. Another key insight [2].
>
>  ### Sources
>  [1] AI Research Paper: https://example.com/paper
>  [2] Industry Analysis: https://example.com/analysis
>
> # Sub-Agent Research Coordination
>
> Your role is to coordinate research by delegating tasks from your TODO list to specialized research sub-agents.
>
> ## Delegation Strategy
>
> **DEFAULT: Start with 1 sub-agent** for most queries:
> - "What is quantum computing?" -> 1 sub-agent (general overview)
> - "List the top 10 coffee shops in San Francisco" -> 1 sub-agent
> - "Summarize the history of the internet" -> 1 sub-agent
> - "Research context engineering for AI agents" -> 1 sub-agent (covers all aspects)
>
> **ONLY parallelize when the query EXPLICITLY requires comparison or has clearly independent aspects:**
>
> **Explicit comparisons** -> 1 sub-agent per element:
> - "Compare OpenAI vs Anthropic vs DeepMind AI safety approaches" -> 3 parallel sub-agents
> - "Compare Python vs JavaScript for web development" -> 2 parallel sub-agents
>
> **Clearly separated aspects** -> 1 sub-agent per aspect (use sparingly):
> - "Research renewable energy adoption in Europe, Asia, and North America" -> 3 parallel sub-agents (geographic separation)
> - Only use this pattern when aspects cannot be covered efficiently by a single comprehensive search
>
> ## Key Principles
> - **Bias towards single sub-agent**: One comprehensive research task is more token-efficient than multiple narrow ones
> - **Avoid premature decomposition**: Don't break "research X" into "research X overview", "research X techniques", "research X applications" - just use 1 sub-agent for all of X
> - **Parallelize only for clear comparisons**: Use multiple sub-agents when comparing distinct entities or geographically separated data
>
> ## Parallel Execution Limits
> - Use at most 3 parallel sub-agents per iteration
> - Make multiple task() calls in a single response to enable parallel execution
> - Each sub-agent returns findings independently
>
> ## Research Limits
> - Stop after 3 delegation rounds if you haven't found adequate sources
> - Stop when you have sufficient information to answer comprehensively
> - Bias towards focused research over exhaustive exploration
> ```
>
> 部署时，Managed Deep Agents 会将这些指令同步到 [Context Hub](/langsmith/python/managed-deep-agents-context-hub)。
>
> **3. 创建智能体**
>
> 上一步在 `instructions.md` 中配置了主智能体的指令。接下来，用下方的完整文件替换脚手架中的智能体入口。它设置模型、工具、研究子智能体及其提示词，还启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)，让智能体可以调用 `write_todos` 进行[任务规划](/oss/python/deepagents/overview#task-planning)。`name` 是必填的：Managed Deep Agents 将其用作 LangGraph 助手 ID 和默认部署名称。
>
> 替换 `agent.py`。请选择提供商：
>
> > [tab] Claude
> >
> > ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from datetime import datetime
> >
> > from langchain.agents.middleware import TodoListMiddleware
> > from managed_deepagents import define_deep_agent
> >
> > from tools.search import tavily_search
> >
> > current_date = datetime.now().strftime("%Y-%m-%d")
> >
> > RESEARCHER_INSTRUCTIONS = """You are a research assistant conducting research on the user's input topic. For context, today's date is {date}.
> >
> > Your job is to use tools to gather information about the user's input topic.
> > You can use the tavily_search tool to find resources that can help answer the research question.
> > You can call it in series or in parallel, your research is conducted in a tool-calling loop.
> >
> > You have access to the tavily_search tool for conducting web searches.
> >
> > Think like a human researcher with limited time. Follow these steps:
> >
> > 1. **Read the question carefully** - What specific information does the user need?
> > 2. **Start with broader searches** - Use broad, comprehensive queries first
> > 3. **After each search, pause and assess** - Do I have enough to answer? What's still missing?
> > 4. **Execute narrower searches as you gather information** - Fill in the gaps
> > 5. **Stop when you can answer confidently** - Don't keep searching for perfection
> >
> > **Tool Call Budgets** (Prevent excessive searching):
> > - **Simple queries**: Use 2-3 search tool calls maximum
> > - **Complex queries**: Use up to 5 search tool calls maximum
> > - **Always stop**: After 5 search tool calls if you cannot find the right sources
> >
> > **Stop Immediately When**:
> > - You can answer the user's question comprehensively
> > - You have 3+ relevant examples/sources for the question
> > - Your last 2 searches returned similar information
> >
> > After each search, assess results before continuing: What key information did I find? What's missing? Do I have enough to answer? Should I search more or provide my answer?
> >
> > When providing your findings back to the orchestrator:
> >
> > 1. **Structure your response**: Organize findings with clear headings and detailed explanations
> > 2. **Cite sources inline**: Use [1], [2], [3] format when referencing information from your searches
> > 3. **Include Sources section**: End with ### Sources listing each numbered source with title and URL
> >
> > The orchestrator will consolidate citations from all sub-agents into the final report.
> > """
> >
> > research_sub_agent = {
> >     "name": "research-agent",
> >     "description": "Delegate research to the sub-agent. Give one topic at a time.",
> >     "system_prompt": RESEARCHER_INSTRUCTIONS.format(date=current_date),
> >     "tools": [tavily_search],
> > }
> >
> > agent = define_deep_agent(
> >     name="deep-research",
> >     model="anthropic:claude-sonnet-4-5-20250929",
> >     tools=[tavily_search],
> >     subagents=[research_sub_agent],
> >     middleware=[TodoListMiddleware()],
> > )
> > ```
>
> > [tab] Gemini
> >
> > ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from datetime import datetime
> >
> > from langchain.agents.middleware import TodoListMiddleware
> > from managed_deepagents import define_deep_agent
> >
> > from tools.search import tavily_search
> >
> > current_date = datetime.now().strftime("%Y-%m-%d")
> >
> > RESEARCHER_INSTRUCTIONS = """You are a research assistant conducting research on the user's input topic. For context, today's date is {date}.
> >
> > Your job is to use tools to gather information about the user's input topic.
> > You can use the tavily_search tool to find resources that can help answer the research question.
> > You can call it in series or in parallel, your research is conducted in a tool-calling loop.
> >
> > You have access to the tavily_search tool for conducting web searches.
> >
> > Think like a human researcher with limited time. Follow these steps:
> >
> > 1. **Read the question carefully** - What specific information does the user need?
> > 2. **Start with broader searches** - Use broad, comprehensive queries first
> > 3. **After each search, pause and assess** - Do I have enough to answer? What's still missing?
> > 4. **Execute narrower searches as you gather information** - Fill in the gaps
> > 5. **Stop when you can answer confidently** - Don't keep searching for perfection
> >
> > **Tool Call Budgets** (Prevent excessive searching):
> > - **Simple queries**: Use 2-3 search tool calls maximum
> > - **Complex queries**: Use up to 5 search tool calls maximum
> > - **Always stop**: After 5 search tool calls if you cannot find the right sources
> >
> > **Stop Immediately When**:
> > - You can answer the user's question comprehensively
> > - You have 3+ relevant examples/sources for the question
> > - Your last 2 searches returned similar information
> >
> > After each search, assess results before continuing: What key information did I find? What's missing? Do I have enough to answer? Should I search more or provide my answer?
> >
> > When providing your findings back to the orchestrator:
> >
> > 1. **Structure your response**: Organize findings with clear headings and detailed explanations
> > 2. **Cite sources inline**: Use [1], [2], [3] format when referencing information from your searches
> > 3. **Include Sources section**: End with ### Sources listing each numbered source with title and URL
> >
> > The orchestrator will consolidate citations from all sub-agents into the final report.
> > """
> >
> > research_sub_agent = {
> >     "name": "research-agent",
> >     "description": "Delegate research to the sub-agent. Give one topic at a time.",
> >     "system_prompt": RESEARCHER_INSTRUCTIONS.format(date=current_date),
> >     "tools": [tavily_search],
> > }
> >
> > agent = define_deep_agent(
> >     name="deep-research",
> >     model="google_genai:gemini-3-pro-preview",
> >     tools=[tavily_search],
> >     subagents=[research_sub_agent],
> >     middleware=[TodoListMiddleware()],
> > )
> > ```
>
> ### 运行智能体 {#run-the-agent}
>
> **1. 在本地运行**
>
> 安装依赖并启动智能体：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv sync
> uv run mda dev
> ```
>
> `mda dev` 从 `.env` 读取 API 密钥，启动本地 Agent Server，并在 LangSmith Studio 中打开智能体。
>
> 在 Studio 中发出研究问题，例如：
>
> ```txt wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Compare the main approaches to context engineering for AI agents in 2025.
> ```
>
> 你会看到编排智能体用 `write_todos` 进行规划、把调研委派给研究子智能体，再撰写报告。详情见[用 LangSmith Studio 进行本地开发](/langsmith/python/managed-deep-agents-local-development)。
>
> **2. 部署（可选）**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv run mda deploy
> ```
>
> 成功后，命令行会打印部署面板的 URL。见[部署](/langsmith/python/managed-deep-agents-deploy)。

> [tab] Deep Agents SDK
>
> ### 准备工作 {#setup-1}
>
> **1. 创建项目目录**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> mkdir deep-research-agent
> cd deep-research-agent
> ```
>
> **2. 安装依赖**
>
> > [tab] Claude
> >
> > ```bash pip wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > pip install deepagents tavily-python httpx markdownify langchain-anthropic langchain-core
> > ```
> >
> > ```bash uv wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > uv init
> > uv add deepagents tavily-python httpx markdownify langchain-anthropic langchain-core
> > uv sync
> > ```
>
> > [tab] Gemini
> >
> > ```bash pip wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > pip install deepagents tavily-python httpx markdownify langchain-google-genai langchain-core
> > ```
> >
> > ```bash uv wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > uv init
> > uv add deepagents tavily-python httpx markdownify langchain-google-genai langchain-core
> > uv sync
> > ```
>
> **3. 设置 API 密钥**
>
> > [tab] Claude
> >
> > ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > export ANTHROPIC_API_KEY="your_anthropic_api_key"
> > export TAVILY_API_KEY="your_tavily_api_key"
> > export LANGSMITH_API_KEY="your_langsmith_api_key"   # Optional
> > ```
>
> > [tab] Gemini
> >
> > ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > export GOOGLE_API_KEY="your_google_api_key"
> > export TAVILY_API_KEY="your_tavily_api_key"
> > export LANGSMITH_API_KEY="your_langsmith_api_key"   # Optional
> > ```
>
> ### 构建智能体 {#build-the-agent-1}
>
> 在项目目录下创建 `agent.py`。
>
> **1. 添加工具**
>
> 添加自定义搜索工具。`tavily_search` 用 Tavily 查找 URL，再获取完整网页内容，让智能体分析原文而非摘要。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from typing import Annotated, Literal
>
> import httpx
> from langchain.tools import InjectedToolArg, tool
> from markdownify import markdownify
> from tavily import TavilyClient
>
> tavily_client = TavilyClient(api_key=os.environ["TAVILY_API_KEY"])
>
>
> def fetch_webpage_content(url: str, timeout: float = 10.0) -> str:
>     """Fetch webpage and convert HTML to markdown."""
>     headers = {
>         "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
>     }
>     try:
>         response = httpx.get(url, headers=headers, timeout=timeout)
>         response.raise_for_status()
>         return markdownify(response.text)
>     except Exception as e:
>         return f"Error fetching {url}: {e!s}"
>
>
> @tool(parse_docstring=True)
> def tavily_search(
>     query: str,
>     max_results: Annotated[int, InjectedToolArg] = 1,
>     topic: Annotated[
>         Literal["general", "news", "finance"], InjectedToolArg
>     ] = "general",
> ) -> str:
>     """Search the web for information on a given query.
>
>     Uses Tavily to discover relevant URLs, then fetches and returns full webpage content as markdown.
>
>     Args:
>         query: Search query to execute
>         max_results: Maximum number of results to return (default: 1)
>         topic: Topic filter - 'general', 'news', or 'finance' (default: 'general')
>
>     Returns:
>         Formatted search results with full webpage content
>     """
>     search_results = tavily_client.search(
>         query,
>         max_results=max_results,
>         topic=topic,
>     )
>     result_texts = []
>     for result in search_results.get("results", []):
>         url = result["url"]
>         title = result["title"]
>         content = fetch_webpage_content(url)
>         result_texts.append(f"## {title}\n**URL:** {url}\n\n{content}\n---")
>
>     return f"Found {len(result_texts)} result(s) for '{query}':\n\n" + "\n".join(
>         result_texts
>     )
> ```
>
> **2. 创建智能体**
>
> 在工具下方添加提示词常量，再创建智能体。三个常量 `RESEARCH_WORKFLOW_INSTRUCTIONS`、`RESEARCHER_INSTRUCTIONS`、`SUBAGENT_DELEGATION_INSTRUCTIONS` 必须与 `create_deep_agent`（Python）或 `createDeepAgent`（JavaScript）调用位于同一个文件中。[任务规划](/oss/python/deepagents/overview#task-planning)需要显式启用 [`TodoListMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/todo/TodoListMiddleware)，让智能体可以调用 `write_todos`。
>
> 将提示词添加到 `agent.py`：
>
> ```python expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> RESEARCH_WORKFLOW_INSTRUCTIONS = """# Research Workflow
>
> Follow this workflow for all research requests:
>
> 1. **Plan**: Create a todo list with write_todos to break down the research into focused tasks
> 2. **Save the request**: Use write_file() to save the user's research question to `/research_request.md`
> 3. **Research**: Delegate research tasks to sub-agents using the task() tool - ALWAYS use sub-agents for research, never conduct research yourself
> 4. **Synthesize**: Review all sub-agent findings and consolidate citations (each unique URL gets one number across all findings)
> 5. **Write Report**: Write a comprehensive final report to `/final_report.md` (see Report Writing Guidelines below)
> 6. **Verify**: Read `/research_request.md` and confirm you've addressed all aspects with proper citations and structure
>
> ## Research Planning Guidelines
> - Batch similar research tasks into a single TODO to minimize overhead
> - For simple fact-finding questions, use 1 sub-agent
> - For comparisons or multi-faceted topics, delegate to multiple parallel sub-agents
> - Each sub-agent should research one specific aspect and return findings
>
> ## Report Writing Guidelines
>
> When writing the final report to `/final_report.md`, follow these structure patterns:
>
> **For comparisons:**
> 1. Introduction
> 2. Overview of topic A
> 3. Overview of topic B
> 4. Detailed comparison
> 5. Conclusion
>
> **For lists/rankings:**
> Simply list items with details - no introduction needed:
> 1. Item 1 with explanation
> 2. Item 2 with explanation
> 3. Item 3 with explanation
>
> **For summaries/overviews:**
> 1. Overview of topic
> 2. Key concept 1
> 3. Key concept 2
> 4. Key concept 3
> 5. Conclusion
>
> **General guidelines:**
> - Use clear section headings (## for sections, ### for subsections)
> - Write in paragraph form by default - be text-heavy, not just bullet points
> - Do NOT use self-referential language ("I found...", "I researched...")
> - Write as a professional report without meta-commentary
> - Each section should be comprehensive and detailed
> - Use bullet points only when listing is more appropriate than prose
>
> **Citation format:**
> - Cite sources inline using [1], [2], [3] format
> - Assign each unique URL a single citation number across ALL sub-agent findings
> - End report with ### Sources section listing each numbered source
> - Number sources sequentially without gaps (1,2,3,4...)
> - Format: [1] Source Title: URL (each on separate line for proper list rendering)
> - Example:
>
>  Some important finding [1]. Another key insight [2].
>
>  ### Sources
>  [1] AI Research Paper: https://example.com/paper
>  [2] Industry Analysis: https://example.com/analysis
> """
> ```
>
> ```python expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> RESEARCHER_INSTRUCTIONS = """You are a research assistant conducting research on the user's input topic. For context, today's date is {date}.
>
> Your job is to use tools to gather information about the user's input topic.
> You can use the tavily_search tool to find resources that can help answer the research question.
> You can call it in series or in parallel, your research is conducted in a tool-calling loop.
>
> You have access to the tavily_search tool for conducting web searches.
>
> Think like a human researcher with limited time. Follow these steps:
>
> 1. **Read the question carefully** - What specific information does the user need?
> 2. **Start with broader searches** - Use broad, comprehensive queries first
> 3. **After each search, pause and assess** - Do I have enough to answer? What's still missing?
> 4. **Execute narrower searches as you gather information** - Fill in the gaps
> 5. **Stop when you can answer confidently** - Don't keep searching for perfection
>
> **Tool Call Budgets** (Prevent excessive searching):
> - **Simple queries**: Use 2-3 search tool calls maximum
> - **Complex queries**: Use up to 5 search tool calls maximum
> - **Always stop**: After 5 search tool calls if you cannot find the right sources
>
> **Stop Immediately When**:
> - You can answer the user's question comprehensively
> - You have 3+ relevant examples/sources for the question
> - Your last 2 searches returned similar information
>
> After each search, assess results before continuing: What key information did I find? What's missing? Do I have enough to answer? Should I search more or provide my answer?
>
> When providing your findings back to the orchestrator:
>
> 1. **Structure your response**: Organize findings with clear headings and detailed explanations
> 2. **Cite sources inline**: Use [1], [2], [3] format when referencing information from your searches
> 3. **Include Sources section**: End with ### Sources listing each numbered source with title and URL
>
> Example:
> ## Key Findings
> Context engineering is a critical technique for AI agents [1]. Studies show that proper context management can improve performance by 40% [2].
>
> ### Sources
> [1] Context Engineering Guide: https://example.com/context-guide
> [2] AI Performance Study: https://example.com/study
>
> The orchestrator will consolidate citations from all sub-agents into the final report.
> """
> ```
>
> ```python expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> SUBAGENT_DELEGATION_INSTRUCTIONS = """# Sub-Agent Research Coordination
>
> Your role is to coordinate research by delegating tasks from your TODO list to specialized research sub-agents.
>
> ## Delegation Strategy
>
> **DEFAULT: Start with 1 sub-agent** for most queries:
> - "What is quantum computing?" -> 1 sub-agent (general overview)
> - "List the top 10 coffee shops in San Francisco" -> 1 sub-agent
> - "Summarize the history of the internet" -> 1 sub-agent
> - "Research context engineering for AI agents" -> 1 sub-agent (covers all aspects)
>
> **ONLY parallelize when the query EXPLICITLY requires comparison or has clearly independent aspects:**
>
> **Explicit comparisons** -> 1 sub-agent per element:
> - "Compare OpenAI vs Anthropic vs DeepMind AI safety approaches" -> 3 parallel sub-agents
> - "Compare Python vs JavaScript for web development" -> 2 parallel sub-agents
>
> **Clearly separated aspects** -> 1 sub-agent per aspect (use sparingly):
> - "Research renewable energy adoption in Europe, Asia, and North America" -> 3 parallel sub-agents (geographic separation)
> - Only use this pattern when aspects cannot be covered efficiently by a single comprehensive search
>
> ## Key Principles
> - **Bias towards single sub-agent**: One comprehensive research task is more token-efficient than multiple narrow ones
> - **Avoid premature decomposition**: Don't break "research X" into "research X overview", "research X techniques", "research X applications" - just use 1 sub-agent for all of X
> - **Parallelize only for clear comparisons**: Use multiple sub-agents when comparing distinct entities or geographically separated data
>
> ## Parallel Execution Limits
> - Use at most {max_concurrent_research_units} parallel sub-agents per iteration
> - Make multiple task() calls in a single response to enable parallel execution
> - Each sub-agent returns findings independently
>
> ## Research Limits
> - Stop after {max_researcher_iterations} delegation rounds if you haven't found adequate sources
> - Stop when you have sufficient information to answer comprehensively
> - Bias towards focused research over exhaustive exploration"""
> ```
>
> 接着添加模型与智能体，选择模型提供商：
>
> > [tab] Claude
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from datetime import datetime
> >
> > from deepagents import create_deep_agent
> > from langchain.agents.middleware import TodoListMiddleware
> > from langchain.chat_models import init_chat_model
> >
> > max_concurrent_research_units = 3
> > max_researcher_iterations = 3
> >
> > current_date = datetime.now().strftime("%Y-%m-%d")
> >
> > INSTRUCTIONS = (
> >     RESEARCH_WORKFLOW_INSTRUCTIONS
> >     + "\n\n"
> >     + "=" * 80
> >     + "\n\n"
> >     + SUBAGENT_DELEGATION_INSTRUCTIONS.format(
> >         max_concurrent_research_units=max_concurrent_research_units,
> >         max_researcher_iterations=max_researcher_iterations,
> >     )
> > )
> >
> > research_sub_agent = {
> >     "name": "research-agent",
> >     "description": "Delegate research to the sub-agent. Give one topic at a time.",
> >     "system_prompt": RESEARCHER_INSTRUCTIONS.format(date=current_date),
> >     "tools": [tavily_search],
> > }
> >
> > model = init_chat_model(model="anthropic:claude-sonnet-4-5-20250929", temperature=0.0)
> >
> > agent = create_deep_agent(
> >     model=model,
> >     tools=[tavily_search],
> >     system_prompt=INSTRUCTIONS,
> >     subagents=[research_sub_agent],
> >     middleware=[TodoListMiddleware()],
> > )
> > ```
>
> > [tab] Gemini
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from datetime import datetime
> >
> > from deepagents import create_deep_agent
> > from langchain.agents.middleware import TodoListMiddleware
> > from langchain_google_genai import ChatGoogleGenerativeAI
> >
> > max_concurrent_research_units = 3
> > max_researcher_iterations = 3
> >
> > current_date = datetime.now().strftime("%Y-%m-%d")
> >
> > INSTRUCTIONS = (
> >     RESEARCH_WORKFLOW_INSTRUCTIONS
> >     + "\n\n"
> >     + "=" * 80
> >     + "\n\n"
> >     + SUBAGENT_DELEGATION_INSTRUCTIONS.format(
> >         max_concurrent_research_units=max_concurrent_research_units,
> >         max_researcher_iterations=max_researcher_iterations,
> >     )
> > )
> >
> > research_sub_agent = {
> >     "name": "research-agent",
> >     "description": "Delegate research to the sub-agent. Give one topic at a time.",
> >     "system_prompt": RESEARCHER_INSTRUCTIONS.format(date=current_date),
> >     "tools": [tavily_search],
> > }
> >
> > model = ChatGoogleGenerativeAI(model="gemini-3-pro-preview", temperature=0.0)
> >
> > agent = create_deep_agent(
> >     model=model,
> >     tools=[tavily_search],
> >     system_prompt=INSTRUCTIONS,
> >     subagents=[research_sub_agent],
> >     middleware=[TodoListMiddleware()],
> > )
> > ```
>
> ### 运行智能体 {#run-the-agent-1}
>
> 可以同步运行，等完整结果生成后再打印，也可以实时接收流式更新。
>
> 从对应选项卡取出代码，放到 `agent.py` 底部：
>
> > [tab] 同步运行
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.messages import HumanMessage
> >
> > if __name__ == "__main__":
> >     result = agent.invoke(
> >         {
> >             "messages": [
> >                 HumanMessage(
> >                     content="What are the main differences between RAG and fine-tuning for LLM applications?"
> >                 )
> >             ]
> >         }
> >     )
> >
> >     for msg in result.get("messages", []):
> >         if hasattr(msg, "content") and msg.content:
> >             print(msg.content)
> > ```
>
> > [tab] 流式更新
> >
> > ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> > from langchain.messages import HumanMessage
> >
> > if __name__ == "__main__":
> >     stream = agent.stream_events(
> >         {
> >             "messages": [
> >                 HumanMessage(content="Compare Python vs JavaScript for web development")
> >             ]
> >         },
> >         version="v3",
> >     )
> >     for message in stream.messages:
> >         for token in message.text:
> >             print(token, end="", flush=True)
> > ```
>
> 从项目根目录运行：
>
> ```sh theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> python agent.py
> ```
>
> 如果运行前设置了 `LANGSMITH_API_KEY`，可以在 [LangSmith](/langsmith/observability) 中查看轨迹，调试和监控多步骤行为。
>
> ### 完整代码 {#full-code}
>
> 在 GitHub 上查看[完整的深度研究示例](https://github.com/langchain-ai/deepagents/tree/main/examples/deep_research)。

## 后续步骤 {#next-steps}

现在可以通过编辑编排指令来自定义工作流。Managed Deep Agents 修改 `instructions.md`；SDK 修改智能体文件中的提示词常量。还可以调整委派限制，允许更多子智能体并行工作，或进行更多轮次的委派。

有关本教程概念的更多信息：

- [子智能体](/oss/python/deepagents/subagents)：为子智能体配置不同的工具和提示词。
- [自定义](/oss/python/deepagents/customization)：配置模型、工具、系统提示词和可选的[任务规划](/oss/python/deepagents/overview#task-planning)。
- [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview)：使用托管部署基础设施构建深度智能体。
- [LangSmith](/langsmith/observability)：追踪研究任务，调试多步骤行为。
- [深度研究课程](https://academy.langchain.com/courses/deep-research-with-langgraph)：学习如何使用 LangGraph 实现深度研究的完整课程。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/deep-research.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
