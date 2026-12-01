---
title: "Parallel search integration"
titleZh: "Parallel 搜索工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/parallel_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ParallelSearchTool 工具。"
integration:
  name: Parallel search
  pypi: langchain-parallel
---

# Parallel 搜索工具集成


> [Parallel](https://platform.parallel.ai/) 是一个面向大语言模型和 AI 应用的实时网页搜索与内容提取平台。

`ParallelSearchTool` 调用 Parallel 的 [Search API](https://docs.parallel.ai/search/search-quickstart)，把传统的搜索、抓取和提取流程合并为一次调用，并返回针对大语言模型优化的结构化摘录。

> [!NOTE]
>
> `ParallelSearchTool` 是正式类名。旧名称 `ParallelWebSearchTool` 仍可作为同一类的别名。如果需要能直接放入 RAG 链的 `BaseRetriever`，请参阅 [ParallelSearchRetriever](/oss/integrations/retrievers/parallel)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 软件包最新版本 |
| :--- | :--- | :---: | :---: | :---: |
| [`ParallelSearchTool`](https://reference.langchain.com/python/langchain-parallel/search_tool/ParallelSearchTool) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/) | ❌ | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI 最新版本" height="100" class="rounded" /></a> |

## 配置 {#setup}

此集成包含在 `langchain-parallel` 软件包中。

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

### 凭据 {#credentials}

前往 [Parallel](https://platform.parallel.ai) 注册并生成 API 密钥，然后设置环境变量 `PARALLEL_API_KEY`：

```python
import getpass
import os

if not os.environ.get("PARALLEL_API_KEY"):
    os.environ["PARALLEL_API_KEY"] = getpass.getpass("Parallel API key:\n")
```

## 实例化 {#instantiation}

```python
from langchain_parallel import ParallelSearchTool

tool = ParallelSearchTool()

# Or pass an explicit key / override the base URL:
# tool = ParallelSearchTool(
#     api_key="your-api-key",
#     base_url="https://api.parallel.ai",  # default
# )
```

## 调用 {#invocation}

### 传入参数直接调用 {#invoke-directly-with-args}

工具需要 `search_queries`（一个或多个关键词字符串）。同时指定 `objective` 可让相关性排序考虑更多信息。还可按需添加域名筛选、获取策略等设置。

```python
result = tool.invoke(
    {
        "search_queries": [
            "AI breakthroughs 2026",
            "machine learning advances",
            "generative AI news",
        ],
        "objective": "What are the latest developments in AI?",
        "max_results": 8,
        "excerpts": {"max_chars_per_result": 2000},
        "mode": "advanced",
        "source_policy": {
            "include_domains": ["arxiv.org", "nature.com"],
            "exclude_domains": ["reddit.com", "twitter.com"],
        },
        "fetch_policy": {
            "max_age_seconds": 86400,
            "timeout_seconds": 60,
        },
        "include_metadata": True,
    }
)

print(f"Found {len(result['results'])} results")
for r in result["results"][:3]:
    print(r["title"], "—", r["url"])
```

```text
Found 8 results
Latest AI Developments 2026 — https://arxiv.org/abs/...
...
```

`mode="basic"` 的延迟较低；`mode="advanced"` 的搜索质量更高。

### 使用 ToolCall 调用 {#invoke-with-a-toolcall}

用模型生成的 `ToolCall` 调用会返回 `ToolMessage`：

```python
model_generated_tool_call = {
    "args": {
        "search_queries": [
            "climate change initiatives",
            "global climate policy 2026",
        ],
        "objective": "Find recent news about climate change initiatives",
        "max_results": 3,
        "source_policy": {
            "include_domains": ["ipcc.ch", "unfccc.int", "nature.com"],
        },
        "include_metadata": True,
    },
    "id": "call_123",
    "name": tool.name,  # "parallel_web_search"
    "type": "tool_call",
}

result = tool.invoke(model_generated_tool_call)
```

### 异步用法 {#async-usage}

```python
async def search_async():
    return await tool.ainvoke(
        {
            "search_queries": ["quantum computing breakthroughs"],
            "objective": "Latest quantum computing breakthroughs",
            "max_results": 5,
        }
    )

result = await search_async()
```

### 参数 {#parameters}

#### 必填 {#required}

- `search_queries`：关键词字符串列表，每条 3 至 6 个词效果最佳。

#### 可选 {#optional}

- `objective`：检索目标的自然语言描述。
- `max_results`：返回的结果数量，默认 10。
- `excerpts`：逐条结果的摘录设置，例如 `{"max_chars_per_result": 1500}`。
- `mode`：`"basic"`（较低延迟）或 `"advanced"`（较高质量）。
- `source_policy`：域名筛选。接受 `SourcePolicy` Pydantic 模型，也接受带有 `include_domains` / `exclude_domains` / `after_date` 的原始字典。
- `fetch_policy`：缓存控制，例如 `{"max_age_seconds": 86400, "timeout_seconds": 60}`。
- `max_chars_total`：所有结果合计的摘录长度上限。
- `client_model` / `session_id` / `location`：转发给 Parallel，用于后续归因和个性化。
- `include_metadata`：在响应中包含客户端计时信息，默认 `True`。
- `timeout`：每次请求的超时时间，单位为秒。

### SourcePolicy Pydantic 模型 {#sourcepolicy-pydantic-model}

[`SourcePolicy`](https://reference.langchain.com/python/langchain-parallel/_types/SourcePolicy) 对应 API 的 `include_domains` / `exclude_domains` / `after_date`。可用它来保证类型安全，也可直接传入字典。

```python
from langchain_parallel import SourcePolicy

result = tool.invoke({
    "search_queries": ["renewable energy policy Europe"],
    "source_policy": SourcePolicy(
        include_domains=["europa.eu", "iea.org", "irena.org"],
        exclude_domains=["wikipedia.org", "reddit.com"],
    ),
    "max_results": 15,
})
```

## 串联使用 {#chaining}

将工具绑定到支持工具调用的聊天模型，再用 [`create_agent`](/oss/langchain/agents) 创建并运行智能体：

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

llm = init_chat_model(model="claude-opus-4-8")
agent = create_agent(model=llm, tools=[tool])

agent.invoke({"messages": [("human", "What are the latest breakthroughs in quantum computing?")]})
```

> [!NOTE]
>
> `ChatParallel` 本身不支持工具调用。可将它用作链中的研究助手，也可将 Parallel 的搜索或提取工具与其他支持工具调用的模型搭配使用。


## 通过 MCP 使用 Parallel Search {#use-parallel-search-over-mcp}

如果希望智能体不安装 `langchain-parallel` 就能调用 Parallel，可以用 [`MCPAdapter`](/reference/python/langchain/mcp/adapter/MCPAdapter/) 连接 Parallel 托管的 [MCP 服务器](https://docs.parallel.ai/integrations/mcp/quickstart)。该服务器提供 `web_search`、`web_fetch` 等工具。不提供 Parallel API 密钥也可以在 `fast` 模式下使用这两个工具，但速率限制更严格。聊天模型仍需要自己的凭证。

> [!NOTE]
>
> 这种方式需要 `langchain[mcp]>=1.4.0`。

```python
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter


async def main():
    # No Parallel API key: free-tier rate limits. The model still needs its own key.
    async with MCPAdapter("https://mcp.parallel.ai/mcp") as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-opus-4-8", tools)
        return await agent.ainvoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": (
                            "Search for recent breakthroughs in quantum computing, "
                            "open one strong source, and summarize it with links."
                        ),
                    }
                ]
            }
        )
```

智能体可以先调用 `web_search`，再用 `web_fetch` 打开某条搜索结果的 URL，并在回答中引用返回的摘录和链接。

若要提高速率限制或解锁 `web_research`，请用 Parallel API 密钥进行身份验证。将配置了 Bearer 令牌的 FastMCP `Client` 传给 [`MCPAdapter`](/reference/python/langchain/mcp/adapter/MCPAdapter/)：

```python
import os

from fastmcp.client import Client
from langchain.agents import create_agent
from langchain.mcp import MCPAdapter

client = Client(
    "https://mcp.parallel.ai/mcp",
    auth=os.environ["PARALLEL_API_KEY"],
)


async def main():
    async with MCPAdapter(client) as adapter:
        tools = await adapter.list_tools()
        agent = create_agent("claude-opus-4-8", tools)
        return await agent.ainvoke(
            {
                "messages": [
                    {
                        "role": "user",
                        "content": "What are the latest breakthroughs in quantum computing?",
                    }
                ]
            }
        )
```

连接细节、工具参数和覆盖用请求头见 [Parallel MCP](https://docs.parallel.ai/integrations/mcp/quickstart) 和 [LangChain MCP](/docs/mcp/index/)。如果要在当前进程内使用带类型的 Search API 参数，优先选用上文的 [`ParallelSearchTool`](https://reference.langchain.com/python/langchain-parallel/search_tool/ParallelSearchTool)。

## 响应格式 {#response-format}

```python
{
    "search_id": "search_abc123...",
    "session_id": "sess_...",
    "results": [
        {
            "url": "https://example.com/page",
            "title": "Page Title",
            "publish_date": "2026-04-01",
            "excerpts": [
                "First relevant excerpt...",
                "Second relevant excerpt...",
            ],
        },
    ],
    "warnings": [...],
    "usage": {...},
    "search_metadata": {  # added by this tool when include_metadata=True (the default)
        "search_duration_seconds": 2.451,
        "search_timestamp": "2026-04-15T10:30:00",
        "actual_results_returned": 5,
    },
}
```

## API 参考 {#api-reference}

详细说明请参阅 [`ParallelSearchTool`](https://reference.langchain.com/python/langchain-parallel/search_tool/ParallelSearchTool) 的 API 参考或 [Parallel Search 参考](https://docs.parallel.ai/api-reference/search/search)。
