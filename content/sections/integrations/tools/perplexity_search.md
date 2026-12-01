---
title: "Perplexity search integration"
titleZh: "Perplexity 搜索工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/perplexity_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Perplexity 搜索工具。"
integration:
  name: Perplexity search
  pypi: langchain-perplexity
---

# Perplexity 搜索工具集成


[Perplexity Search](https://docs.perplexity.ai/docs/search/quickstart) 是一个面向大语言模型和智能体的网页搜索 API，返回经过排序且标明来源的结果。它为 [perplexity.ai](https://www.perplexity.ai/) 的问答引擎提供搜索能力，可通过专用的 [Search API 端点](https://docs.perplexity.ai/api-reference/search-post)调用。

本页说明如何将 Perplexity Search API 用作 LangChain 工具。

## 配置 {#setup}

### 安装 {#installation}

安装 LangChain 的 Perplexity 集成包：

```python
pip install -qU langchain-perplexity

# and some deps for this notebook
pip install -qU langchain langchain-openai
```

### 凭据 {#credentials}

要使用此集成，需要 Perplexity API 密钥。请在 [Perplexity API 密钥控制台](https://www.perplexity.ai/account/api/keys)创建密钥。

```python
import getpass
import os

if not os.environ.get("PPLX_API_KEY"):
    os.environ["PPLX_API_KEY"] = getpass.getpass("Perplexity API key:\n")
```

如果偏好这个名称，也可以使用 `PERPLEXITY_API_KEY`。

## 使用 PerplexitySearchResults 工具 {#using-perplexitysearchresults-tool}

`PerplexitySearchResults` 是 LangChain 智能体可用于执行 Perplexity 搜索的工具。调用后返回由搜索结果组成的 JSON 数组，每条结果包含 `title`、`url`、`snippet`、`date` 和 `last_updated` 字段。

```python
from langchain_perplexity import PerplexitySearchResults

# Initialize the PerplexitySearchResults tool
search_tool = PerplexitySearchResults(max_results=5)

# Perform a search query
search_results = search_tool.invoke("When was the last time the New York Knicks won the NBA Championship?")

print("Search Results:", search_results)
```

### PerplexitySearchResults 的高级功能 {#advanced-features-for-perplexitysearchresults}

该工具接受以下构造参数和调用参数：

- `max_results`：要返回的结果数量。
- `country`：ISO 国家或地区代码，用于优先显示相关结果，例如 `"US"`。
- `search_domain_filter`：要包含或排除的域名列表，最多 20 个。在域名前加 `-` 表示排除该域名。参见[域名筛选文档](https://docs.perplexity.ai/docs/search/filters/domain-filter)。
- `search_recency_filter`：可选值为 `"day"`、`"week"`、`"month"` 或 `"year"`。参见[日期与时间筛选文档](https://docs.perplexity.ai/docs/search/filters/date-time-filters)。
- `search_after_date` / `search_before_date`：格式为 `MM/DD/YYYY` 的日期字符串。

```python
from langchain_perplexity import PerplexitySearchResults

# Restrict results to a recent timeframe and a specific set of domains
search_tool = PerplexitySearchResults(
    max_results=10,
    country="US",
    search_recency_filter="week",
    search_domain_filter=["nytimes.com", "reuters.com", "-pinterest.com"],
)

results = search_tool.invoke("Latest AI research papers")
print(results)
```

```python
from langchain_perplexity import PerplexitySearchResults

# Restrict results to a specific date range
search_tool = PerplexitySearchResults(
    max_results=5,
    search_after_date="01/01/2025",
    search_before_date="06/30/2025",
)

results = search_tool.invoke("US Federal Reserve interest rate decisions")
print(results)
```

## 在智能体中使用 {#use-within-an-agent}

可以在 LangGraph 智能体中使用 `PerplexitySearchResults` 工具。这样智能体就能按需搜索网络，获得有依据且标明来源的信息。

首先设置语言模型。你需要提供 OpenAI API 密钥：

```python
import getpass

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("OpenAI API key:\n")
```

```python
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model
from langchain_perplexity import PerplexitySearchResults


# Initialize the language model
model = init_chat_model(model="gpt-6.1-sol", temperature=0)

# Initialize the Perplexity search tool
perplexity_search = PerplexitySearchResults(
    max_results=5,
    search_recency_filter="month",
)

# Create the agent
agent = create_agent(model, [perplexity_search])

# Run the agent
user_input = "What are the latest developments in quantum computing?"

stream = agent.stream_events(
    {"messages": [{"role": "user", "content": user_input}]},
    version="v3",
)
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

---

## API 参考 {#api-reference}

有关 Perplexity Search API 及其全部选项的详细说明，请参阅 [Search API 参考](https://docs.perplexity.ai/api-reference/search-post)和 [Perplexity API 文档](https://docs.perplexity.ai)。
