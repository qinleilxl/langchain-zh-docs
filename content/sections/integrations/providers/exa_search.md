---
title: "Exa integrations"
titleZh: "Exa 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/exa_search"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Exa。"
---

# Exa 集成

> [Exa](https://exa.ai/) 是面向 AI 和开发者的知识 API。
>

## 安装与配置 {#installation-and-setup}

`Exa` 集成由独立的[合作伙伴软件包](https://pypi.org/project/langchain-exa/)提供。按以下方式安装：

```python
pip install -qU langchain-exa
```

要使用此软件包，还需将环境变量 `EXA_API_KEY` 设置为你的 Exa API 密钥。

## 检索器 {#retriever}

可以在标准检索流水线中使用 [`ExaSearchRetriever`](/oss/integrations/tools/exa_search#using-exasearchretriever)。导入方式如下。

请参阅[使用示例](/oss/integrations/tools/exa_search)。

```python
from langchain_exa import ExaSearchRetriever
```

## 工具 {#tools}

可按照 [Exa 工具调用文档](/oss/integrations/tools/exa_search#use-within-an-agent)所示，将 Exa 用作智能体的工具。

请参阅[使用示例](/oss/integrations/tools/exa_search)。

### ExaFindSimilarResults {#exafindsimilarresults}

此工具调用 Metaphor Search API，并返回 JSON。

```python
from langchain_exa.tools import ExaFindSimilarResults
```

### ExaSearchResults {#exasearchresults}

Exa 搜索工具。

```python
from langchain_exa.tools import ExaSearchResults
```

## Exa 搜索检索器 {#exa-search-retriever}

按以下方式检索搜索结果：

```python
from langchain_exa import ExaSearchRetriever

exa_api_key = "YOUR API KEY"

# Create a new instance of the ExaSearchRetriever
exa = ExaSearchRetriever(exa_api_key=exa_api_key)

# Search for a query and save the results
results  = exa.invoke("What is the capital of France?")

# Print the results
print(results)
```

### 高级功能 {#advanced-features}

可以使用文本长度限制、摘要和实时抓取等高级功能：

```python
from langchain_exa import ExaSearchRetriever, TextContentsOptions

# Create a new instance with advanced options
exa = ExaSearchRetriever(
    exa_api_key="YOUR API KEY",
    k=20,  # Number of results (1-100)
    type="auto",  # Can be "neural", "keyword", or "auto"
    livecrawl="always",  # Can be "always", "fallback", or "never"
    summary=True,  # Get an AI-generated summary of each result
    text_contents_options={"max_characters": 3000}  # Limit text length
)

# Search for a query with custom summary prompt
exa_with_custom_summary = ExaSearchRetriever(
    exa_api_key="YOUR API KEY",
    summary={"query": "generate one line summary in simple words."}  # Custom summary prompt
)
```

## Exa 搜索结果 {#exa-search-results}

按以下方式运行 ExaSearchResults 模块：

```python
from langchain_exa import ExaSearchResults

# Initialize the ExaSearchResults tool
search_tool = ExaSearchResults(exa_api_key="YOUR API KEY")

# Perform a search query
search_results = search_tool._run(
    query="When was the last time the New York Knicks won the NBA Championship?",
    num_results=5,
    text_contents_options=True,
    highlights=True
)

print("Search Results:", search_results)
```

## Exa 查找相似结果 {#exa-find-similar-results}

按以下方式运行 ExaFindSimilarResults 模块：

```python
from langchain_exa import ExaFindSimilarResults

# Initialize the ExaFindSimilarResults tool
find_similar_tool = ExaFindSimilarResults(exa_api_key="YOUR API KEY")

# Find similar results based on a URL
similar_results = find_similar_tool._run(
    url="http://espn.com",
    num_results=5,
    text_contents_options=True,
    highlights=True
)

print("Similar Results:", similar_results)
```

## 配置选项 {#configuration-options}

所有 Exa 工具都支持以下通用参数：

- `num_results`（1–100）：返回的搜索结果数量。
- `type`：搜索类型，可为 “neural”“keyword” 或 “auto”。
- `livecrawl`：实时抓取模式，可为 “always”“fallback” 或 “never”。
- `summary`：获取 AI 生成的摘要，接受 True/False 或自定义提示字典。
- `text_contents_options`：限制文本长度的字典，例如 `{"max_characters": 2000}`。
- `highlights`：是否包含高亮文本片段，接受 True/False。
