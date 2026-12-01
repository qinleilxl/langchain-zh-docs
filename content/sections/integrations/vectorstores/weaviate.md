---
title: "Weaviate integration"
titleZh: "Weaviate 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/weaviate"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Weaviate 向量存储。"
integration:
  name: Weaviate
  pypi: langchain-weaviate
  featured: true
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: true
  passes_standard_tests: false
  multi_tenancy: true
  ids_in_add_documents: true
---

# Weaviate 向量存储集成

本笔记本介绍如何使用 `langchain-weaviate` 包在 LangChain 中接入 Weaviate 向量存储。

> [Weaviate](https://weaviate.io/) 是开源向量数据库，支持保存数据对象和所选机器学习模型生成的向量嵌入，并能扩展到数十亿个数据对象。

使用此集成需要一个正在运行的 Weaviate 数据库实例。

## 最低版本要求 {#minimum-versions}

此模块要求 Weaviate `1.23.7` 或更高版本。建议使用最新版 Weaviate。

## 连接到 Weaviate {#connecting-to-weaviate}

本笔记本假定 Weaviate 的本地实例正在 `http://localhost:8080` 运行，且已开放 50051 端口供 [gRPC 流量](https://weaviate.io/blog/grpc-performance-improvements)使用。可通过以下方式连接：

```python
weaviate_client = weaviate.connect_to_local()
```

### 其他部署方式 {#other-deployment-options}

Weaviate 有[多种部署方式](https://weaviate.io/developers/weaviate/starter-guides/which-weaviate)，例如使用 [Weaviate Cloud Services（WCS）](https://console.weaviate.cloud)、[Docker](https://weaviate.io/developers/weaviate/installation/docker-compose) 或 [Kubernetes](https://weaviate.io/developers/weaviate/installation/kubernetes)。

如果采用了其他方式部署 Weaviate 实例，请[参阅连接方式说明](https://weaviate.io/developers/weaviate/client-libraries/python#instantiate-a-client)。可以选择不同的[辅助函数](https://weaviate.io/developers/weaviate/client-libraries/python#python-client-v4-helper-functions)，也可[创建自定义实例](https://weaviate.io/developers/weaviate/client-libraries/python#python-client-v4-explicit-connection)。

> 注意，需要使用 `v4` 客户端 API，它会创建 `weaviate.WeaviateClient` 对象。

### 身份验证 {#authentication}

某些 Weaviate 实例（例如在 WCS 上运行的实例）已启用身份验证，例如使用 API 密钥、用户名和密码，或两者结合。

更多信息请参阅[客户端身份验证指南](https://weaviate.io/developers/weaviate/client-libraries/python#authentication)和[身份验证配置详解](https://weaviate.io/developers/weaviate/configuration/authentication)。

### 连接现有集合（复用索引） {#connect-to-an-existing-collection-reuse-an-index}

如果在本地 Weaviate 实例中已创建集合，可以直接连接：

```python
from langchain_weaviate import WeaviateVectorStore

store = WeaviateVectorStore(
    client=weaviate_client,
    index_name="Test",
    text_key="text",
)
```

## 安装 {#installation}

```python
# install package
# pip install -Uqq langchain-weaviate
# pip install openai tiktoken langchain
```

## 环境配置 {#environment-setup}

本笔记本通过 `OpenAIEmbeddings` 调用 OpenAI API。建议获取 OpenAI API 密钥，并将其导出为名为 `OPENAI_API_KEY` 的环境变量。

完成后，系统将自动读取 OpenAI API 密钥。如果不熟悉环境变量，请参阅 [Python os.environ 文档](https://docs.python.org/3/library/os.html#os.environ)或[这份指南](https://www.twilio.com/en-us/blog/environment-variables-python)。

## 用法 {#usage}

## 按相似性查找对象 {#find-objects-by-similarity}

下面演示如何查找与查询相似的对象，从导入数据到查询 Weaviate 实例。

### 第一步：导入数据 {#step-1-data-import}

首先加载一个长文本文件并将内容分块，生成要添加到 `Weaviate` 的数据。


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import TextLoader
from langchain_openai import OpenAIEmbeddings
from langchain_text_splitters import CharacterTextSplitter
```

```python
loader = TextLoader("state_of_the_union.txt")
documents = loader.load()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
docs = text_splitter.split_documents(documents)

embeddings = OpenAIEmbeddings()
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/langchain_core/_api/deprecation.py:117: LangChainDeprecationWarning: The class `langchain_community.embeddings.openai.OpenAIEmbeddings` was deprecated in langchain-community 0.1.0 and will be removed in 0.2.0. An updated version of the class exists in the langchain-openai package and should be used instead. To use it run `pip install -U langchain-openai` and import as `from langchain_openai import OpenAIEmbeddings`.
  warn_deprecated(
```

接下来可以导入数据。

首先连接 Weaviate 实例，使用返回的 `weaviate_client` 对象。例如，可以按以下方式导入文档：

```python
import weaviate
from langchain_weaviate.vectorstores import WeaviateVectorStore
```

```python
weaviate_client = weaviate.connect_to_local()
db = WeaviateVectorStore.from_documents(docs, embeddings, client=weaviate_client)
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
```

### 第二步：执行搜索 {#step-2-perform-the-search}

现在可以执行相似性搜索。搜索会基于 Weaviate 保存的嵌入与查询文本生成的嵌入，返回与查询文本最相似的文档。

```python
query = "What did the president say about Ketanji Brown Jackson"
docs = db.similarity_search(query)

# Print the first 100 characters of each result
for i, doc in enumerate(docs):
    print(f"\nDocument {i + 1}:")
    print(doc.page_content[:100] + "...")
```

```text
Document 1:
Tonight. I call on the Senate to: Pass the Freedom to Vote Act. Pass the John Lewis Voting Rights Ac...

Document 2:
And so many families are living paycheck to paycheck, struggling to keep up with the rising cost of ...

Document 3:
Vice President Harris and I ran for office with a new economic vision for America.

Invest in Ameri...

Document 4:
A former top litigator in private practice. A former federal public defender. And from a family of p...
```

也可添加过滤条件，按条件包含或排除结果。（参阅[更多过滤示例](https://weaviate.io/developers/weaviate/search/filters)。）

```python
from weaviate.classes.query import Filter

for filter_str in ["blah.txt", "state_of_the_union.txt"]:
    search_filter = Filter.by_property("source").equal(filter_str)
    filtered_search_results = db.similarity_search(query, filters=search_filter)
    print(len(filtered_search_results))
    if filter_str == "state_of_the_union.txt":
        assert len(filtered_search_results) > 0  # There should be at least one result
    else:
        assert len(filtered_search_results) == 0  # There should be no results
```

```text
0
4
```

也可以提供 `k`，它表示返回结果数量的上限。

```python
search_filter = Filter.by_property("source").equal("state_of_the_union.txt")
filtered_search_results = db.similarity_search(query, filters=search_filter, k=3)
assert len(filtered_search_results) <= 3
```

### 衡量结果的相似性 {#quantify-result-similarity}

可选择获取相关性分数。这个相对分数表示某项结果在本次搜索结果中的匹配程度。

注意，这是相对分数，不应据此设定相关性阈值。但可用来比较同一结果集中不同结果的相关性。

```python
docs = db.similarity_search_with_score("country", k=5)

for doc in docs:
    print(f"{doc[1]:.3f}", ":", doc[0].page_content[:100] + "...")
```

```text
0.935 : For that purpose we’ve mobilized American ground forces, air squadrons, and ship deployments to prot...
0.500 : And built the strongest, freest, and most prosperous nation the world has ever known.

Now is the h...
0.462 : If you travel 20 miles east of Columbus, Ohio, you’ll find 1,000 empty acres of land.

It won’t loo...
0.450 : And my report is this: the State of the Union is strong—because you, the American people, are strong...
0.442 : Tonight. I call on the Senate to: Pass the Freedom to Vote Act. Pass the John Lewis Voting Rights Ac...
```

## 搜索机制 {#search-mechanism}

`similarity_search` 使用 Weaviate 的[混合搜索](https://weaviate.io/developers/weaviate/api/graphql/search-operators#hybrid)。

混合搜索将向量搜索和关键词搜索结合，`alpha` 是向量搜索的权重。`similarity_search` 函数允许通过关键字参数传入其他参数，具体可用参数请参阅[参考文档](https://weaviate.io/developers/weaviate/api/graphql/search-operators#hybrid)。

如下所示，可以传入 `alpha=0` 来执行纯关键词搜索：

```python
docs = db.similarity_search(query, alpha=0)
docs[0]
```

```python
Document(page_content='Tonight. I call on the Senate to: Pass the Freedom to Vote Act. Pass the John Lewis Voting Rights Act. And while you’re at it, pass the Disclose Act so Americans can know who is funding our elections. \n\nTonight, I’d like to honor someone who has dedicated his life to serve this country: Justice Stephen Breyer—an Army veteran, Constitutional scholar, and retiring Justice of the United States Supreme Court. Justice Breyer, thank you for your service. \n\nOne of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court. \n\nAnd I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.', metadata={'source': 'state_of_the_union.txt'})
```

## 持久化 {#persistence}

通过 `langchain-weaviate` 添加的数据将按照 Weaviate 的配置持久保存。

例如，WCS 实例配置为无限期保留数据，而 Docker 实例可以配置为将数据保存在卷中。详情请参阅 [Weaviate 的持久化说明](https://weaviate.io/developers/weaviate/configuration/persistence)。

## 多租户 {#multi-tenancy}

[多租户](https://weaviate.io/developers/weaviate/concepts/data#multi-tenancy)可让单个 Weaviate 实例包含多个相互隔离、采用相同配置的数据集合。这适用于 SaaS 等多用户应用，让每位最终用户都拥有自己的独立数据集合。

使用多租户时，向量存储需要获得 `tenant` 参数。

添加数据时，请按下面的示例提供 `tenant` 参数。

```python
db_with_mt = WeaviateVectorStore.from_documents(
    docs, embeddings, client=weaviate_client, tenant="Foo"
)
```

```text
2024-Mar-26 03:40 PM - langchain_weaviate.vectorstores - INFO - Tenant Foo does not exist in index LangChain_30b9273d43b3492db4fb2aba2e0d6871. Creating tenant.
```

执行查询时也要提供 `tenant` 参数。

```python
db_with_mt.similarity_search(query, tenant="Foo")
```

```python
[Document(page_content='Tonight. I call on the Senate to: Pass the Freedom to Vote Act. Pass the John Lewis Voting Rights Act. And while you’re at it, pass the Disclose Act so Americans can know who is funding our elections. \n\nTonight, I’d like to honor someone who has dedicated his life to serve this country: Justice Stephen Breyer—an Army veteran, Constitutional scholar, and retiring Justice of the United States Supreme Court. Justice Breyer, thank you for your service. \n\nOne of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court. \n\nAnd I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.', metadata={'source': 'state_of_the_union.txt'}),
 Document(page_content='And so many families are living paycheck to paycheck, struggling to keep up with the rising cost of food, gas, housing, and so much more. \n\nI understand. \n\nI remember when my Dad had to leave our home in Scranton, Pennsylvania to find work. I grew up in a family where if the price of food went up, you felt it. \n\nThat’s why one of the first things I did as President was fight to pass the American Rescue Plan.  \n\nBecause people were hurting. We needed to act, and we did. \n\nFew pieces of legislation have done more in a critical moment in our history to lift us out of crisis. \n\nIt fueled our efforts to vaccinate the nation and combat COVID-19. It delivered immediate economic relief for tens of millions of Americans.  \n\nHelped put food on their table, keep a roof over their heads, and cut the cost of health insurance. \n\nAnd as my Dad used to say, it gave people a little breathing room.', metadata={'source': 'state_of_the_union.txt'}),
 Document(page_content='He and his Dad both have Type 1 diabetes, which means they need insulin every day. Insulin costs about $10 a vial to make.  \n\nBut drug companies charge families like Joshua and his Dad up to 30 times more. I spoke with Joshua’s mom. \n\nImagine what it’s like to look at your child who needs insulin and have no idea how you’re going to pay for it.  \n\nWhat it does to your dignity, your ability to look your child in the eye, to be the parent you expect to be. \n\nJoshua is here with us tonight. Yesterday was his birthday. Happy birthday, buddy.  \n\nFor Joshua, and for the 200,000 other young people with Type 1 diabetes, let’s cap the cost of insulin at $35 a month so everyone can afford it.  \n\nDrug companies will still do very well. And while we’re at it let Medicare negotiate lower prices for prescription drugs, like the VA already does.', metadata={'source': 'state_of_the_union.txt'}),
 Document(page_content='Putin’s latest attack on Ukraine was premeditated and unprovoked. \n\nHe rejected repeated efforts at diplomacy. \n\nHe thought the West and NATO wouldn’t respond. And he thought he could divide us at home. Putin was wrong. We were ready.  Here is what we did.   \n\nWe prepared extensively and carefully. \n\nWe spent months building a coalition of other freedom-loving nations from Europe and the Americas to Asia and Africa to confront Putin. \n\nI spent countless hours unifying our European allies. We shared with the world in advance what we knew Putin was planning and precisely how he would try to falsely justify his aggression.  \n\nWe countered Russia’s lies with truth.   \n\nAnd now that he has acted the free world is holding him accountable. \n\nAlong with twenty-seven members of the European Union including France, Germany, Italy, as well as countries like the United Kingdom, Canada, Japan, Korea, Australia, New Zealand, and many others, even Switzerland.', metadata={'source': 'state_of_the_union.txt'})]
```

## 异步用法 {#asynchronous-usage}

`langchain-weaviate` 支持 Weaviate 的原生异步客户端。将已连接的 [`WeaviateAsyncClient`](https://weaviate.io/developers/weaviate/client-libraries/python/async) 作为 `client_async` 参数传入，同时还要传入同步 `client`。异步方法（`afrom_texts`、`aadd_texts`、`asimilarity_search`、`asimilarity_search_with_score`、`amax_marginal_relevance_search` 及其变体）就会直接使用异步客户端，无需在线程池中运行同步客户端。


> [!NOTE]
>
> 原生异步要求 `langchain-weaviate` `0.0.8` 或更高版本。若调用异步方法时没有传入 `client_async`，向量存储会回退到在执行器中运行同步客户端，并记录警告。代码仍可运行，但不会执行真正的异步 I/O。


与同步辅助函数 `connect_to_local()` 不同，`use_async_with_*` 返回的是**尚未连接**的客户端。使用前必须执行 `await client.connect()`。同步 `client` 仍是必需的，因为要用它管理集合和架构。

```python
import weaviate
from langchain_weaviate import WeaviateVectorStore

# Synchronous client (used for schema/collection management)
weaviate_client = weaviate.connect_to_local()

# Asynchronous client — must be connected explicitly
weaviate_client_async = weaviate.use_async_with_local()
await weaviate_client_async.connect()

db = await WeaviateVectorStore.afrom_texts(
    texts,
    embeddings,
    client=weaviate_client,
    client_async=weaviate_client_async,
)

results = await db.asimilarity_search(
    "What did the president say about Ketanji Brown Jackson", k=3
)
for doc in results:
    print(doc.page_content[:100] + "...")
```

使用完毕后，请关闭两个客户端以释放连接：

```python
weaviate_client.close()
await weaviate_client_async.close()
```

## 检索器选项 {#retriever-options}

Weaviate 也可以用作检索器。

### 最大边际相关性（MMR）搜索 {#maximal-marginal-relevance-search-mmr}

除了在检索器中使用相似性搜索，还可以使用 `mmr`。

```python
retriever = db.as_retriever(search_type="mmr")
retriever.invoke(query)[0]
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
```

```python
Document(page_content='Tonight. I call on the Senate to: Pass the Freedom to Vote Act. Pass the John Lewis Voting Rights Act. And while you’re at it, pass the Disclose Act so Americans can know who is funding our elections. \n\nTonight, I’d like to honor someone who has dedicated his life to serve this country: Justice Stephen Breyer—an Army veteran, Constitutional scholar, and retiring Justice of the United States Supreme Court. Justice Breyer, thank you for your service. \n\nOne of the most serious constitutional responsibilities a President has is nominating someone to serve on the United States Supreme Court. \n\nAnd I did that 4 days ago, when I nominated Circuit Court of Appeals Judge Ketanji Brown Jackson. One of our nation’s top legal minds, who will continue Justice Breyer’s legacy of excellence.', metadata={'source': 'state_of_the_union.txt'})
```

## 搭配 LangChain 使用 {#use-with-langchain}

大语言模型（LLM）的一个已知局限是，训练数据可能已经过时，或不包含所需的特定领域知识。

请看下面的示例：

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini", temperature=0)
llm.invoke("What did the president say about Justice Breyer")
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/langchain_core/_api/deprecation.py:117: LangChainDeprecationWarning: The class `langchain_community.chat_models.openai.ChatOpenAI` was deprecated in langchain-community 0.0.10 and will be removed in 0.2.0. An updated version of the class exists in the langchain-openai package and should be used instead. To use it run `pip install -U langchain-openai` and import as `from langchain_openai import ChatOpenAI`.
  warn_deprecated(
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/langchain_core/_api/deprecation.py:117: LangChainDeprecationWarning: The function `predict` was deprecated in LangChain 0.1.7 and will be removed in 0.2.0. Use invoke instead.
  warn_deprecated(
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
```

```text
"I'm sorry, I cannot provide real-time information as my responses are generated based on a mixture of licensed data, data created by human trainers, and publicly available data. The last update was in October 2021."
```

向量存储能补充 LLM 的能力，提供存储和检索相关信息的方式。这可以将 LLM 的推理和语言能力，与向量存储检索相关信息的能力结合。

LLM 和向量存储结合的两种常见用途是：

- 问答
- 检索增强生成（RAG）

### 带来源的问答 {#question-answering-with-sources}

向量存储可以增强 LangChain 的问答能力。下面演示如何实现。

本节使用 `RetrievalQAWithSourcesChain` 从索引查找文档。

首先再次对文本分块，并导入 Weaviate 向量存储。

```python
from langchain_classic.chains import RetrievalQAWithSourcesChain
from langchain_openai import OpenAI
```

```python
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_text(state_of_the_union)
```

```python
docsearch = WeaviateVectorStore.from_texts(
    texts,
    embeddings,
    client=weaviate_client,
    metadatas=[{"source": f"{i}-pl"} for i in range(len(texts))],
)
```

现在可以指定检索器并构建链：

```python
chain = RetrievalQAWithSourcesChain.from_chain_type(
    OpenAI(temperature=0), chain_type="stuff", retriever=docsearch.as_retriever()
)
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/langchain_core/_api/deprecation.py:117: LangChainDeprecationWarning: The class `langchain_community.llms.openai.OpenAI` was deprecated in langchain-community 0.0.10 and will be removed in 0.2.0. An updated version of the class exists in the langchain-openai package and should be used instead. To use it run `pip install -U langchain-openai` and import as `from langchain_openai import OpenAI`.
  warn_deprecated(
```

运行链来提问：

```python
chain(
    {"question": "What did the president say about Justice Breyer"},
    return_only_outputs=True,
)
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/langchain_core/_api/deprecation.py:117: LangChainDeprecationWarning: The function `__call__` was deprecated in LangChain 0.1.0 and will be removed in 0.2.0. Use invoke instead.
  warn_deprecated(
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
```

```text
{'answer': ' The president thanked Justice Stephen Breyer for his service and announced his nomination of Judge Ketanji Brown Jackson to the Supreme Court.\n',
 'sources': '31-pl'}
```

### 检索增强生成 {#retrieval-augmented-generation}

LLM 和向量存储结合的另一种常见用法是检索增强生成（RAG）。它先用检索器从向量存储查找相关信息，再由 LLM 根据检索到的数据和提示生成输出。

先完成类似的配置：

```python
with open("state_of_the_union.txt") as f:
    state_of_the_union = f.read()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
texts = text_splitter.split_text(state_of_the_union)
```

```python
docsearch = WeaviateVectorStore.from_texts(
    texts,
    embeddings,
    client=weaviate_client,
    metadatas=[{"source": f"{i}-pl"} for i in range(len(texts))],
)

retriever = docsearch.as_retriever()
```

需要为 RAG 模型构建模板，让检索到的信息填入模板。

```python
from langchain_core.prompts import ChatPromptTemplate

template = """You are an assistant for question-answering tasks. Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.
Question: {question}
Context: {context}
Answer:
"""
prompt = ChatPromptTemplate.from_template(template)

print(prompt)
```

```text
input_variables=['context', 'question'] messages=[HumanMessagePromptTemplate(prompt=PromptTemplate(input_variables=['context', 'question'], template="You are an assistant for question-answering tasks. Use the following pieces of retrieved context to answer the question. If you don't know the answer, just say that you don't know. Use three sentences maximum and keep the answer concise.\nQuestion: {question}\nContext: {context}\nAnswer:\n"))]
```

```python
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(model="gpt-5.4-mini", temperature=0)
```

运行单元格后会得到非常相似的输出。

```python
from langchain_core.output_parsers import StrOutputParser
from langchain_core.runnables import RunnablePassthrough

rag_chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

rag_chain.invoke("What did the president say about Justice Breyer")
```

```text
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
/workspaces/langchain-weaviate/.venv/lib/python3.12/site-packages/pydantic/main.py:1024: PydanticDeprecatedSince20: The `dict` method is deprecated; use `model_dump` instead. Deprecated in Pydantic V2.0 to be removed in V3.0. See Pydantic V2 Migration Guide at https://errors.pydantic.dev/2.6/migration/
  warnings.warn('The `dict` method is deprecated; use `model_dump` instead.', category=PydanticDeprecatedSince20)
```

```text
"The president honored Justice Stephen Breyer for his service to the country as an Army veteran, Constitutional scholar, and retiring Justice of the United States Supreme Court. The president also mentioned nominating Circuit Court of Appeals Judge Ketanji Brown Jackson to continue Justice Breyer's legacy of excellence. The president expressed gratitude towards Justice Breyer and highlighted the importance of nominating someone to serve on the United States Supreme Court."
```

注意，模板由你自己编写，可以按需定制。

### 小结和资源 {#wrap-up--resources}

Weaviate 是可扩展、可用于生产的向量存储。

通过此集成，可以让 Weaviate 搭配 LangChain，为大语言模型提供可靠的数据存储，从而增强模型能力。它易于扩展且可用于生产，适合作为 LangChain 应用的向量存储，并可缩短上线时间。
