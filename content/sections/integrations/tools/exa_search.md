---
title: "Exa search integration"
titleZh: "Exa 搜索工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/exa_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Exa 搜索工具。"
integration:
  name: Exa search
  pypi: langchain-exa
---

# Exa 搜索工具集成


Exa 是专为大语言模型设计的搜索引擎。可以用**自然语言查询**搜索互联网文档，再从选定的文档中获取**清洗后的 HTML 内容**。

与 Google 等基于关键词的搜索不同，Exa 的神经搜索能够理解查询的含义并返回相关文档。例如，搜索 `"fascinating article about cats"`，比较 [Google](https://www.google.com/search?q=fascinating+article+about+cats) 和 [Exa](https://search.exa.ai/search?q=fascinating%20article%20about%20cats&autopromptString=Here%20is%20a%20fascinating%20article%20about%20cats%3A) 的结果。Google 根据关键词“fascinating”返回经过 SEO 优化的列表式文章，而 Exa 能按整句话的含义搜索。

本笔记本介绍如何在 LangChain 中使用 Exa Search。

## 配置 {#setup}

### 安装 {#installation}

安装 LangChain 的 Exa 集成包：

```python
pip install -qU langchain-exa

# and some deps for this notebook
pip install -qU langchain langchain-openai
```

### 凭据 {#credentials}

要使用此集成，需要 Exa API 密钥。[在此注册](https://dashboard.exa.ai/)可以获得 10 美元的免费额度。完成首次搜索等指定操作还能获得更多额度。

```python
import getpass
import os

if not os.environ.get("EXA_API_KEY"):
    os.environ["EXA_API_KEY"] = getpass.getpass("Exa API key:\n")
```

## 使用 ExaSearchResults 工具 {#using-exasearchresults-tool}

ExaSearchResults 是 LangChain 智能体可用于执行 Exa 搜索的工具，为搜索操作提供了更结构化的接口：

```python
from langchain_exa import ExaSearchResults

# Initialize the ExaSearchResults tool
search_tool = ExaSearchResults(exa_api_key=os.environ["EXA_API_KEY"])

# Perform a search query
search_results = search_tool._run(
    query="When was the last time the New York Knicks won the NBA Championship?",
    num_results=5,
    text_contents_options=True,
    highlights=True,
)

print("Search Results:", search_results)
```

### ExaSearchResults 的高级功能 {#advanced-features-for-exasearchresults}

可使用多种高级搜索选项，例如指定搜索类型、实时抓取和内容筛选：

```python
# Perform a search query with advanced options
search_results = search_tool._run(
    query="Latest AI research papers",
    num_results=10,  # Number of results (1-100)
    type="auto",  # Can be "neural", "keyword", or "auto"
    livecrawl="always",  # Can be "always", "fallback", or "never"
    text_contents_options={"max_characters": 2000},  # Limit text length
    summary={"query": "generate one liner"},  # Custom summary prompt
)

print("Advanced Search Results:")
print(search_results)
```

## 使用 ExaFindSimilarResults 工具 {#using-exafindsimilarresults-tool}

ExaFindSimilarResults 可以查找与给定 URL 对应网页相似的网页，适合查找相关内容或做竞品分析：

```python
from langchain_exa import ExaFindSimilarResults

# Initialize the ExaFindSimilarResults tool
find_similar_tool = ExaFindSimilarResults(exa_api_key=os.environ["EXA_API_KEY"])

# Find similar results based on a URL
similar_results = find_similar_tool._run(
    url="http://espn.com", num_results=5, text_contents_options=True, highlights=True
)

print("Similar Results:", similar_results)
```

## 在智能体中使用 {#use-within-an-agent}

可以在 LangGraph 智能体中使用 ExaSearchResults 和 ExaFindSimilarResults 工具。这样智能体就能根据用户查询按需搜索信息，并查找相似内容。

首先设置语言模型。你需要提供 OpenAI API 密钥：

```python
import getpass

if not os.environ.get("OPENAI_API_KEY"):
    os.environ["OPENAI_API_KEY"] = getpass.getpass("OpenAI API key:\n")
```

还需要安装 LangGraph：

```python
pip install -qU langgraph
```

```python
from langchain.chat_models import init_chat_model
from langchain_exa import ExaFindSimilarResults, ExaSearchResults
from langchain.agents import create_agent


# Initialize the language model
model = init_chat_model(model="gpt-6.1-sol", model_provider="openai", temperature=0)

# Initialize Exa Tools
exa_search = ExaSearchResults(
    exa_api_key=os.environ["EXA_API_KEY"],
    max_results=5,
)

exa_find_similar = ExaFindSimilarResults(
    exa_api_key=os.environ["EXA_API_KEY"],
    max_results=5,
)

# Create agent with both tools
agent = create_agent(model, [exa_search, exa_find_similar])

# Example 1: Basic search
user_input = "What are the latest developments in quantum computing?"

stream = agent.stream_events({"messages": user_input}, version="v3")
for snapshot in stream.values:
    snapshot["messages"][-1].pretty_print()
```

## 使用 ExaSearchRetriever {#using-exasearchretriever}

ExaSearchRetriever 是一个借助 Exa Search 查找相关文档的检索器。

> [!NOTE]
>
> **TextContentsOptions** 的 `max_characters` 参数原名 `max_length`，旧名称已弃用。请改用 `max_characters`。
>


### 基本用法 {#basic-usage}

下面是 ExaSearchRetriever 的简单使用示例：

```python
from langchain_exa import ExaSearchRetriever

# Create a new instance of the ExaSearchRetriever
exa = ExaSearchRetriever(exa_api_key=os.environ["EXA_API_KEY"])

# Search for a query and save the results
results = exa.invoke("What is the capital of France?")

# Print the results
print(results)
```

### 高级功能 {#advanced-features}

可使用多种高级功能，例如控制结果数量、搜索类型、实时抓取、摘要和文本内容选项：

```python
from langchain_exa import ExaSearchRetriever

# Create a new instance with advanced options
exa = ExaSearchRetriever(
    exa_api_key=os.environ["EXA_API_KEY"],
    k=20,  # Number of results (1-100)
    type="auto",  # Can be "neural", "keyword", or "auto"
    livecrawl="always",  # Can be "always", "fallback", or "never"
    text_contents_options={"max_characters": 3000},  # Limit text length
    # Custom prompt for an LLM generated summary of page content
    summary={"query": "generate one line summary in simple words."},
)

# Search with advanced options
results = exa.invoke("Latest developments in quantum computing")
print(f"Found {len(results)} results")
for result in results[:3]:  # Print first 3 results
    print(f"Title: {result.metadata.get('title', 'N/A')}")
    print(f"URL: {result.metadata.get('url', 'N/A')}")
    print(f"Summary: {result.metadata.get('summary', 'N/A')}")
    print("-" * 80)
```

---

## API 参考 {#api-reference}

有关 Exa API 所有功能和配置的详细说明，请参阅 [Exa API 文档](https://docs.exa.ai/)。
