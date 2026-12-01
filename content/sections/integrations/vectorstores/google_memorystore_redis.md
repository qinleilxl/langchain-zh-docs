---
title: "Google memorystore for Redis integration"
titleZh: "Google Memorystore for Redis 向量存储集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/google_memorystore_redis"
status: "translated"
descriptionZh: "使用 LangChain 接入 Google Memorystore for Redis 向量存储。"
integration:
  name: Google memorystore for Redis
  pypi: langchain-google-memorystore-redis
---

# Google Memorystore for Redis 向量存储集成

> [Google Memorystore for Redis](https://cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview) 是由 Redis 内存数据存储驱动的完全托管服务，可用于构建亚毫秒级数据访问的应用缓存。借助 Memorystore for Redis 的 LangChain 集成，可以为数据库应用添加 AI 功能。

本笔记本介绍如何使用 `MemorystoreVectorStore` 类在 [Memorystore for Redis](https://cloud.google.com/memorystore/docs/redis/memorystore-for-redis-overview) 中存储向量嵌入。

请访问 [GitHub](https://github.com/googleapis/langchain-google-memorystore-redis-python/) 了解该软件包。

[![在 Colab 中打开](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/googleapis/langchain-google-memorystore-redis-python/blob/main/docs/vector_store.ipynb)

## 前提条件 {#pre-reqs}

## 开始之前 {#before-you-begin}

运行本笔记本前，需要完成以下操作：

* [创建 Google Cloud 项目](https://developers.google.com/workspace/guides/create-project)
* [启用 Memorystore for Redis API](https://console.cloud.google.com/flows/enableapi?apiid=redis.googleapis.com)。
* [创建 Memorystore for Redis 实例](https://cloud.google.com/memorystore/docs/redis/create-instance-console)。确保版本不低于 7.2。

### 🦜🔗 安装库 {#library-installation}

此集成在独立的 `langchain-google-memorystore-redis` 包中，需要先安装。

```python
pip install -upgrade --quiet langchain-google-memorystore-redis langchain
```

**仅限 Colab：**取消注释并运行以下单元格以重启内核，也可使用按钮重启内核。对于 Gemini Enterprise Agent Platform Workbench，可使用顶部按钮重启终端。

```python
# # Automatically restart kernel after installs so that your environment can access the new packages
# import IPython

# app = IPython.Application.instance()
# app.kernel.do_shutdown(True)
```

### ☁ 设置 Google Cloud 项目 {#set-your-google-cloud-project}

设置 Google Cloud 项目，以便在本笔记本中使用 Google Cloud 资源。

如果不知道项目 ID，请尝试以下方法：

* 运行 `gcloud config list`。
* 运行 `gcloud projects list`。
* 参阅帮助页面：[查找项目 ID](https://support.google.com/googleapi/answer/7014113)。

```python
# @markdown Please fill in the value below with your Google Cloud project ID and then run the cell.

PROJECT_ID = "my-project-id"  # @param {type:"string"}

# Set the project id
!gcloud config set project {PROJECT_ID}
```

### 🔐 身份验证 {#authentication}

使用已登录本笔记本的 IAM 用户身份在 Google Cloud 进行验证，以访问你的 Google Cloud 项目。

* 如果使用 Colab 运行本笔记本，请执行下面的单元格，然后继续。
* 如果使用 Gemini Enterprise Agent Platform Workbench，请参阅 [Workbench 配置说明](https://github.com/GoogleCloudPlatform/generative-ai/tree/main/setup-env)。

```python
from google.colab import auth

auth.authenticate_user()
```

## 基本用法 {#basic-usage}

### 初始化向量索引 {#initialize-a-vector-index}

```python
import redis
from langchain_google_memorystore_redis import (
    DistanceStrategy,
    HNSWConfig,
    RedisVectorStore,
)

# Connect to a Memorystore for Redis instance
redis_client = redis.from_url("redis://127.0.0.1:6379")

# Configure HNSW index with descriptive parameters
index_config = HNSWConfig(
    name="my_vector_index", distance_strategy=DistanceStrategy.COSINE, vector_size=128
)

# Initialize/create the vector store index
RedisVectorStore.init_index(client=redis_client, index_config=index_config)
```

### 准备文档 {#prepare-documents}

在使用向量存储前，需要先处理文本并将其转成数值表示。步骤如下：

* 加载文本：TextLoader 从文件（如「state_of_the_union.txt」）获取文本数据。
* 拆分文本：CharacterTextSplitter 将文本分成更小的片段，供嵌入模型处理。


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.document_loaders import TextLoader
from langchain_text_splitters import CharacterTextSplitter

loader = TextLoader("./state_of_the_union.txt")
documents = loader.load()
text_splitter = CharacterTextSplitter(chunk_size=1000, chunk_overlap=0)
docs = text_splitter.split_documents(documents)
```

### 将文档添加到向量存储 {#add-documents-to-the-vector-store}

文本准备完毕并生成嵌入后，可以通过以下方法将它们插入 Redis 向量存储。

#### 方法一：使用类方法直接插入 {#method-1-classmethod-for-direct-insertion}

这种方式通过 from_documents 类方法，在一步中完成嵌入生成及插入：


> [!WARNING]
>
> `langchain-community` 包已停止维护。从 `langchain_community` 导入的示例可能已经过时或无法运行，请谨慎使用。


```python
from langchain_community.embeddings.fake import FakeEmbeddings

embeddings = FakeEmbeddings(size=128)
redis_client = redis.from_url("redis://127.0.0.1:6379")
rvs = RedisVectorStore.from_documents(
    docs, embedding=embeddings, client=redis_client, index_name="my_vector_index"
)
```

#### 方法二：通过实例插入 {#method-2-instance-based-insertion}

这种方式可以灵活使用新建或现有的 RedisVectorStore：

* [可选] 创建 RedisVectorStore 实例：实例化 RedisVectorStore 对象并根据需要进行配置。若已有实例，直接进入下一步。
* 添加文本和元数据：向实例提供原始文本和元数据。系统会自动生成嵌入并插入向量存储。

```python
rvs = RedisVectorStore(
    client=redis_client, index_name="my_vector_index", embeddings=embeddings
)
ids = rvs.add_texts(
    texts=[d.page_content for d in docs], metadatas=[d.metadata for d in docs]
)
```

### 执行相似性搜索（KNN） {#perform-a-similarity-search-knn}

填充向量存储后，即可搜索与查询语义相似的文本。以下是使用默认设置执行 KNN（K 最近邻搜索）的方法：

* 编写查询：用自然语言问题表达搜索意图，例如「总统对 Ketanji Brown Jackson 说了什么？」
* 检索相似结果：`similarity_search` 方法会从向量存储中查找与查询含义最接近的条目。

```python
import pprint

query = "What did the president say about Ketanji Brown Jackson"
knn_results = rvs.similarity_search(query=query)
pprint.pprint(knn_results)
```

### 执行范围相似性搜索 {#perform-a-range-based-similarity-search}

范围查询可以在传入查询文本时指定相似性阈值，从而更精确地控制返回范围：

* 编写查询：用自然语言问题表达搜索意图。
* 设置相似性阈值：distance_threshold 参数确定结果需要多接近才会被视为相关。
* 检索结果：`similarity_search_with_score` 方法从向量存储查找符合指定阈值的条目。

```python
rq_results = rvs.similarity_search_with_score(query=query, distance_threshold=0.8)
pprint.pprint(rq_results)
```

### 执行最大边际相关性（MMR）搜索 {#perform-a-maximal-marginal-relevance-mmr-search}

MMR 查询旨在找出既与查询相关、彼此又有差异的结果，减少搜索结果中的冗余。

* 编写查询：用自然语言问题表达搜索意图。
* 平衡相关性和多样性：lambda_mult 参数控制在严格相关和增加结果多样性之间的取舍。
* 检索 MMR 结果：`max_marginal_relevance_search` 方法根据 lambda 设置返回兼顾相关性和多样性的条目。

```python
mmr_results = rvs.max_marginal_relevance_search(query=query, lambda_mult=0.90)
pprint.pprint(mmr_results)
```

## 将向量存储用作检索器 {#use-the-vector-store-as-a-retriever}

可以将向量存储转换为检索器，便于与其他 LangChain 组件集成。这种做法有以下优点：

* LangChain 兼容性：许多 LangChain 工具和方法可以直接与检索器交互。
* 易用性：`as_retriever()` 方法将向量存储转换为更便于查询的形式。

```python
retriever = rvs.as_retriever()
results = retriever.invoke(query)
pprint.pprint(results)
```

## 清理 {#clean-up}

### 从向量存储删除文档 {#delete-documents-from-the-vector-store}

有时需要从向量存储删除文档及其向量，可使用 `delete` 方法。

```python
rvs.delete(ids)
```

### 删除向量索引 {#delete-a-vector-index}

某些情况下需要删除现有向量索引，常见原因包括：

* 更改索引配置：如需修改索引参数，通常需要先删除索引再重新创建。
* 存储管理：删除未使用的索引可以释放 Redis 实例中的空间。

注意：删除向量索引是不可逆的。操作前请确认不再需要已存储的向量和搜索功能。

```python
# Delete the vector index
RedisVectorStore.drop_index(client=redis_client, index_name="my_vector_index")
```
