---
title: "ParallelSearchRetriever integration"
titleZh: "Parallel 搜索检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/parallel"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 ParallelSearchRetriever 检索器。"
integration:
  name: ParallelSearchRetriever
  pypi: langchain-parallel
  self_host: false
  cloud_offering: true
  package_md: '[`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel/retrievers/ParallelSearchRetriever)'
---

# Parallel 搜索检索器集成

[`ParallelSearchRetriever`](https://reference.langchain.com/python/langchain-parallel/retrievers/ParallelSearchRetriever) 是由 [Parallel](https://platform.parallel.ai/) 的 [Search API](https://docs.parallel.ai/search/search-quickstart) 提供支持的 LangChain [`BaseRetriever`](/oss/deepagents/retrieval)。它返回含有丰富 `metadata`（`url`、`title`、`publish_date`、`search_id`、`excerpts`、`query`）的 `list[Document]`，可接入任意 RAG 流水线。

> [!NOTE]
>
> 如果需要让大语言模型调用工具并直接获取原始搜索响应，而不是 `Document`，请参阅 [ParallelSearchTool](/oss/integrations/tools/parallel_search)。


## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | JS 支持 | 软件包最新版本 |
| :--- | :--- | :---: | :---: |
| [`ParallelSearchRetriever`](https://reference.langchain.com/python/langchain-parallel/retrievers/ParallelSearchRetriever) | [`langchain-parallel`](https://reference.langchain.com/python/langchain-parallel) | ❌ | <a href="https://pypi.org/project/langchain-parallel/" target="_blank"><img src="https://img.shields.io/pypi/v/langchain-parallel?style=flat-square&label=%20&color=orange" alt="PyPI 最新版本" /></a> |

## 准备工作 {#setup}

此集成由 `langchain-parallel` 包提供。

```bash pip
pip install -U langchain-parallel
```
```bash uv
uv add langchain-parallel
```

### 凭据 {#credentials}

前往 [Parallel](https://platform.parallel.ai) 注册并生成 API 密钥。在环境中设置 `PARALLEL_API_KEY`：

```python
import getpass
import os

if not os.environ.get("PARALLEL_API_KEY"):
    os.environ["PARALLEL_API_KEY"] = getpass.getpass("Parallel API key:\n")
```

## 实例化 {#instantiation}

```python
from langchain_parallel import ParallelSearchRetriever

retriever = ParallelSearchRetriever(
    max_results=3,
    excerpts={"max_chars_per_result": 800},
)
```

## 使用方法 {#usage}

返回的每个 `Document` 会将摘录合并到 `page_content`，并在 `metadata` 中提供来源 URL、标题和发布日期：

```python
docs = retriever.invoke("breakthroughs in fusion energy 2025")
for d in docs:
    print(d.metadata.get("title"), "—", d.metadata.get("url"))
    print(d.page_content[:200], "...\n")
```

```text
Net energy gain in fusion: NIF results — https://www.nature.com/articles/...
The National Ignition Facility achieved net energy gain on December 5, 2022 ...

Commonwealth Fusion's SPARC milestone — https://news.mit.edu/...
SPARC is on track for first plasma in 2026 ...
```

### 自定义搜索 {#configured-search}

除关键词 `search_queries` 外，还可以传入 `objective`，更加详细地描述检索目标。检索器会将来源和抓取策略转交给底层 Search API。

```python
configured = ParallelSearchRetriever(
    max_results=5,
    excerpts={"max_chars_per_result": 1500},
    mode="basic",  # 'basic' (lower latency) or 'advanced' (higher quality)
    source_policy={
        "include_domains": ["nature.com", "science.org", "iter.org"],
    },
)

docs = configured.invoke(
    "What's the latest peer-reviewed result on net-energy-gain fusion?"
)
```

### 异步用法 {#async}

```python
docs = await retriever.ainvoke("Latest GLP-1 trial results 2025")
```

## 在链中使用 {#use-within-a-chain}

`ParallelSearchRetriever` 可接入任意 LangChain 链：

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain.chat_models import init_chat_model

llm = init_chat_model(model="claude-opus-4-8")

prompt = ChatPromptTemplate.from_messages([
    ("system", "Answer using only the context below. Cite URLs."),
    ("human", "Context:\n{context}\n\nQuestion: {question}"),
])

def format_docs(docs):
    return "\n\n".join(
        f"[{d.metadata.get('url')}] {d.page_content[:500]}" for d in docs
    )

chain = (
    {"context": retriever | format_docs, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

chain.invoke("What was the most recent fusion energy breakthrough?")
```

## API 参考 {#api-reference}

详情请参阅 [`ParallelSearchRetriever`](https://reference.langchain.com/python/langchain-parallel/retrievers/ParallelSearchRetriever) API 参考或 [Parallel Search API 指南](https://docs.parallel.ai/search/search-quickstart)。
