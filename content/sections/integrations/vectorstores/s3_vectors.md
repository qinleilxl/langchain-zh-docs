---
title: "Amazon S3 Vectors integration"
titleZh: "Amazon S3 Vectors 集成"
source: "https://docs.langchain.com/oss/python/integrations/vectorstores/s3_vectors"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Amazon S3 Vectors 向量存储。"
integration:
  name: AmazonS3Vectors
  pypi: langchain-aws
  delete_by_id: true
  filtering: true
  search_by_vector: true
  search_with_score: true
  async_api: false
  passes_standard_tests: false
  multi_tenancy: false
  ids_in_add_documents: true
---

# Amazon S3 Vectors 集成

> [Amazon S3 Vectors](https://aws.amazon.com/s3/features/vectors/) 是原生支持存储和查询向量的云对象存储。它面向不要求内存向量数据库所具备的高吞吐量和低延迟的大型向量数据集，无需配置基础设施。

本文介绍如何使用 `langchain-aws` 包中的 `AmazonS3Vectors` 向量存储。

## 配置 {#setup}

### 安装 {#installation}

```bash pip
pip install -U langchain-aws
```
```bash uv
uv add langchain-aws
```


> [!NOTE]
>
> `AmazonS3Vectors` 要求使用 `langchain-aws>=0.2.31`。


### 创建向量存储桶 {#create-a-vector-bucket}

使用此向量存储前，必须先创建 S3 向量存储桶。首次写入时会自动创建向量索引，除非你传入 `create_index_if_not_exist=False`。

```bash
aws s3vectors create-vector-bucket --vector-bucket-name my-vector-bucket
```

创建存储桶需要 `s3vectors:CreateVectorBucket` 权限。详情请参阅 [S3 Vectors 入门](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-getting-started.html)。

### 凭据 {#credentials}

向量存储使用标准 AWS 凭据链。你也可以传入 `region_name`、`credentials_profile_name` 或现有的 boto3 `client`。

## 初始化 {#initialization}

```python
from langchain_aws import BedrockEmbeddings
from langchain_aws.vectorstores import AmazonS3Vectors

embeddings = BedrockEmbeddings(model_id="amazon.titan-embed-text-v2:0")

vector_store = AmazonS3Vectors(
    vector_bucket_name="my-vector-bucket",
    index_name="my-index",
    embedding=embeddings,
)
```

索引名称长度必须为 3 到 63 个字符，以字母或数字开头和结尾，只能包含小写字母、数字、连字符和点号。

## 管理向量存储 {#manage-vector-store}

### 添加条目 {#add-items}

```python
from langchain_core.documents import Document

vector_store.add_documents(
    [
        Document("Star Wars", id="key1", metadata={"genre": "scifi"}),
        Document("Jurassic Park", id="key2", metadata={"genre": "scifi"}),
        Document("Finding Nemo", id="key3", metadata={"genre": "family"}),
    ]
)
```

还可以在一次调用中创建存储并添加文本：

```python
vector_store = AmazonS3Vectors.from_texts(
    ["hello", "developer", "wife"],
    vector_bucket_name="my-vector-bucket",
    index_name="my-index",
    embedding=embeddings,
)
```

### 删除条目 {#delete-items}

```python
vector_store.delete(ids=["key1", "key2"])
```


> [!WARNING]
>
> 调用 `delete()` 时如果不传入 `ids`，会删除整个向量索引及其中所有数据。除非确实要删除索引，否则务必传入 `ids`。


### 按 ID 读取条目 {#get-items-by-id}

```python
docs = vector_store.get_by_ids(["key1", "key3"])
```


> [!NOTE]
>
> 如果找不到任一请求的 ID，`get_by_ids` 会抛出 `ValueError`，不会返回已找到的子集。


## 查询 {#query}

### 相似性搜索 {#similarity-search}

```python
results = vector_store.similarity_search("adventures in space", k=2)

for doc in results:
    print(doc.page_content)
```

### 带分数的相似性搜索 {#similarity-search-with-score}

返回的分数是距离，因此数值越低，匹配越接近。

```python
results = vector_store.similarity_search_with_score("adventures in space", k=2)

for doc, score in results:
    print(score, doc.page_content)
```

### 按元数据过滤 {#metadata-filtering}

过滤条件使用 S3 Vectors 的语法：

```python
vector_store.similarity_search_with_score(
    "adventures in space",
    filter={"genre": {"$eq": "family"}},
)
```

支持的运算符请参阅[元数据过滤](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-metadata-filtering.html)。

### 按向量搜索 {#search-by-vector}

```python
results = vector_store.similarity_search_by_vector(embeddings.embed_query("space"), k=2)
```

## 配置 {#configuration}

### 距离度量 {#distance-metric}

`distance_metric` 接受 `cosine`（默认值）或 `euclidean`。此参数在创建索引时确定，事后更改对现有索引无效。

```python
vector_store = AmazonS3Vectors(
    vector_bucket_name="my-vector-bucket",
    index_name="my-index",
    embedding=embeddings,
    distance_metric="euclidean",
)
```

### 不可用于过滤的元数据 {#non-filterable-metadata}

`non_filterable_metadata_keys` 中列出的元数据键会被保存，并随文档一起返回，但不能用于过滤。对其中任一键设置过滤条件会抛出 `ValidationException`。此设置在创建索引时确定。

```python
vector_store = AmazonS3Vectors(
    vector_bucket_name="my-vector-bucket",
    index_name="my-index",
    embedding=embeddings,
    non_filterable_metadata_keys=["raw_source"],
)
```

### 页面内容的存储 {#page-content-storage}

默认情况下，文档文本存储在元数据的 `_page_content` 键下。可以设置 `page_content_metadata_key` 来更改该键，也可将其设为 `None`，只对文本生成嵌入而不保存原文。此时，检索返回的文档的 `page_content` 为空。

元数据受 S3 Vectors 的[限制和约束](https://docs.aws.amazon.com/AmazonS3/latest/userguide/s3-vectors-limitations.html)约束，其中包括每个向量的元数据总大小不得超过 40 KB。

## 用作检索器 {#use-as-a-retriever}

```python
retriever = vector_store.as_retriever(search_kwargs={"k": 2})
retriever.invoke("adventures in space")
```

## API 参考 {#api-reference}

有关所有功能和配置选项的详细说明，请参阅 [`AmazonS3Vectors` API 参考](https://reference.langchain.com/python/langchain-aws/vectorstores/s3_vectors/base/AmazonS3Vectors)。
