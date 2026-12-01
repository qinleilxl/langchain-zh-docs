---
title: "PerplexitySearch integration"
titleZh: "Perplexity 搜索检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/perplexity_search"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 PerplexitySearchRetriever。"
integration:
  name: PerplexitySearchRetriever
  pypi: langchain-perplexity
  self_host: false
  cloud_offering: true
  package_md: '[`langchain-perplexity`](https://reference.langchain.com/python/langchain-perplexity/retrievers/PerplexitySearchRetriever)'
---

# Perplexity 搜索检索器集成

> [Perplexity Search](https://docs.perplexity.ai/docs/search/quickstart) 是面向大语言模型和智能体的网页搜索 API，返回经过排序并注明来源的结果。[Search API 端点](https://docs.perplexity.ai/api-reference/search-post)返回为 Perplexity 答案引擎提供支持的原始网页搜索结果。

可以将 Perplexity Search 用作[检索器](/oss/deepagents/retrieval)。本文演示该集成特有的功能。阅读后可查看[相关用例](/oss/deepagents/rag)，了解如何将此检索器接入更大的链。

## 准备工作 {#setup}

### 安装 {#installation}

此集成由 `langchain-perplexity` 包提供：

```python
pip install -qU langchain-perplexity
```

### 凭据 {#credentials}

使用此集成需要 Perplexity API 密钥。请在 [Perplexity API 密钥控制台](https://www.perplexity.ai/account/api/keys)创建密钥，然后将其设为 `PPLX_API_KEY` 环境变量（此集成也接受 `PERPLEXITY_API_KEY`）。

```python
import getpass
import os

if not os.environ.get("PPLX_API_KEY"):
    os.environ["PPLX_API_KEY"] = getpass.getpass("Perplexity API key:\n")
```

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
# os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
# os.environ["LANGSMITH_TRACING"] = "true"
```

## 实例化 {#instantiation}

`PerplexitySearchRetriever` 的构造函数接受以下参数：

- `k`：最多返回多少条结果（1 至 20）。默认为 `10`。
- `max_tokens`：所有结果的总令牌数上限。
- `max_tokens_per_page`：每个结果页面返回的令牌数上限。
- `country`：ISO 国家代码，用于让结果优先匹配某个国家（如 `"US"`）。
- `search_domain_filter`：要纳入或排除的域名列表，最多 20 个。在域名前加 `-` 可排除该域名。详情见[域名筛选文档](https://docs.perplexity.ai/docs/search/filters/domain-filter)。
- `search_recency_filter`：取值为 `"day"`、`"week"`、`"month"` 或 `"year"`。详情见[日期和时间筛选文档](https://docs.perplexity.ai/docs/search/filters/date-time-filters)。
- `search_after_date` / `search_before_date`：采用 `MM/DD/YYYY` 格式的日期字符串。

```python
from langchain_perplexity import PerplexitySearchRetriever

retriever = PerplexitySearchRetriever(k=3)
```

## 使用方法 {#usage}

```python
query = "what year was breath of the wild released?"

retriever.invoke(query)
```

返回的每个 [`Document`](https://reference.langchain.com/python/langchain-core/documents/base/Document) 都会将结果的 `snippet` 放入 `page_content`，并在 `metadata` 中提供 `title`、`url`、`date` 和 `last_updated`。

### 带筛选条件的用法 {#filtered-usage}

可以使用 Perplexity Search API 支持的筛选条件来限制搜索范围：

```python
from langchain_perplexity import PerplexitySearchRetriever

retriever = PerplexitySearchRetriever(
    k=5,
    country="US",
    search_recency_filter="week",
    search_domain_filter=["nytimes.com", "reuters.com", "-pinterest.com"],
)

retriever.invoke("US Federal Reserve interest rate decisions")
```

```python
from langchain_perplexity import PerplexitySearchRetriever

# Restrict results to a specific date range
retriever = PerplexitySearchRetriever(
    k=5,
    search_after_date="01/01/2025",
    search_before_date="06/30/2025",
)

retriever.invoke("US Federal Reserve interest rate decisions")
```

## 在链中使用 {#use-within-a-chain}

可以将此检索器接入链，构建简单的 RAG 流水线。

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_openai import ChatOpenAI

prompt = ChatPromptTemplate.from_template(
    """Answer the question based only on the context provided.

Context: {context}

Question: {question}"""
)

llm = ChatOpenAI(model="gpt-6.1-sol")


def format_docs(docs):
    return "\n\n".join(doc.page_content for doc in docs)


chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

chain.invoke("What were the major outcomes of the most recent Federal Reserve meeting?")
```

---

## API 参考 {#api-reference}

有关 Perplexity Search API 及其所有选项的详细说明，请参阅 [Search API 参考](https://docs.perplexity.ai/api-reference/search-post)和 [Perplexity API 文档](https://docs.perplexity.ai)。
