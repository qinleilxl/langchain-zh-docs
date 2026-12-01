---
title: "Store integrations"
titleZh: "存储集成"
source: "https://docs.langchain.com/oss/python/integrations/stores"
status: "translated"
descriptionZh: "使用 LangChain Python 接入键值存储。"
---

# 存储集成

## 概览 {#overview}

LangChain 提供键值存储接口，按键存储和检索数据。在 LangChain 中，它主要用于缓存[嵌入向量](/oss/integrations/embeddings)。

## 接口 {#interface}

所有 [`BaseStores`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 实现都支持以下接口：

- `mget(key: Sequence[str]) -> List[Optional[bytes]]`：读取多个键对应的值；如果某个键不存在，则返回 `None`
- `mset(key_value_pairs: Sequence[Tuple[str, bytes]]) -> None`：设置多个键对应的值
- `mdelete(key: Sequence[str]) -> None`：删除多个键
- `yield_keys(prefix: Optional[str] = None) -> Iterator[str]`：逐一返回存储中的键，可以指定前缀来筛选

> [!NOTE]
>
> 为提高效率，基础存储在一次操作中处理**多个**键值对。这可减少网络往返次数，也可能让底层存储更高效地执行批量操作。


## 用于本地开发的内置存储 {#built-in-stores-for-local-development}

- [InMemoryByteStore](/oss/integrations/stores/in_memory)
- [LocalFileStore](/oss/integrations/stores/file_system)

## 自定义存储 {#custom-stores}

也可以继承 [`BaseStore`](https://reference.langchain.com/python/langchain-core/stores/BaseStore) 类来实现自定义存储。更多细节请参阅[存储接口文档](https://reference.langchain.com/python/langchain-core/stores/BaseStore)。

## 全部键值存储 {#all-key-value-stores}

| 集成 | 下载量 |
| :--- | :--- |
| [`AstraDBByteStore`](/oss/integrations/stores/astradb) | <span data-sort-value="167000"><a href="https://pypi.org/project/langchain-astradb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-astradb/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`ElasticsearchEmbeddingsCache`](/oss/integrations/stores/elasticsearch) | <span data-sort-value="138000"><a href="https://pypi.org/project/langchain-elasticsearch/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-elasticsearch/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`OpenVikingStore`](/oss/integrations/stores/openviking) | <span data-sort-value="81495"><a href="https://pypi.org/project/langchain-openviking/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-openviking/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`M3Store`](https://github.com/skynetcmd/m3-memory/blob/main/docs/integrations/LANGCHAIN.md) | <span data-sort-value="15000"><a href="https://pypi.org/project/m3-memory/" target="_blank"><img src="https://static.pepy.tech/badge/m3-memory/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`CockroachDBStore`](https://cockroachdb.github.io/langchain-cockroachdb/guides/long-term-memory/) | <span data-sort-value="7000"><a href="https://pypi.org/project/langchain-cockroachdb/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-cockroachdb/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`HindsightStore`](https://docs.hindsight.vectorize.io/sdks/integrations/langgraph) | <span data-sort-value="3000"><a href="https://pypi.org/project/hindsight-langgraph/" target="_blank"><img src="https://static.pepy.tech/badge/hindsight-langgraph/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`OmemStore`](https://infrastructure.omem-cloud.com/docs) | <span data-sort-value="2000"><a href="https://pypi.org/project/omem-infrastructure/" target="_blank"><img src="https://static.pepy.tech/badge/omem-infrastructure/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`PplStore`](https://github.com/ppl-crm/ppl-memory) | <span data-sort-value="2000"><a href="https://pypi.org/project/ppl-memory/" target="_blank"><img src="https://static.pepy.tech/badge/ppl-memory/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`MemtomemHybridStore`](https://github.com/memtomem/memtomem/blob/main/docs/guides/langgraph-hybrid-store.md) | <span data-sort-value="1652"><a href="https://pypi.org/project/memtomem/" target="_blank"><img src="https://static.pepy.tech/badge/memtomem/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`PostgresStore`](https://skamalj.github.io/agentstate-reducer/langgraph/stores/) | <span data-sort-value="671"><a href="https://pypi.org/project/langgraph-store-postgres/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-postgres/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`BigtableByteStore`](/oss/integrations/stores/bigtable) | <span data-sort-value="555"><a href="https://pypi.org/project/langchain-google-bigtable/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-google-bigtable/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`DynamoDBStore`](https://skamalj.github.io/agentstate-reducer/langgraph/stores/) | <span data-sort-value="547"><a href="https://pypi.org/project/langgraph-store-dynamodb/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-dynamodb/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`QdrantStore`](https://pypi.org/project/langgraph-store-qdrant/) | <span data-sort-value="488"><a href="https://pypi.org/project/langgraph-store-qdrant/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-qdrant/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`LithtrixStore`](https://docs.lithtrix.ai/integrations/langgraph) | <span data-sort-value="408"><a href="https://pypi.org/project/lithtrix-langgraph/" target="_blank"><img src="https://static.pepy.tech/badge/lithtrix-langgraph/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`LoomStore`](https://github.com/ClickHouse/loom/blob/main/docs/features/integrations/frameworks.md#langgraph) | <span data-sort-value="309"><a href="https://pypi.org/project/clickhouse-loom/" target="_blank"><img src="https://static.pepy.tech/badge/clickhouse-loom/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`XNSByteStore`](https://docs.xns.tech) | <span data-sort-value="255"><a href="https://pypi.org/project/langchain-xns/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-xns/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`CosmosDBStore`](https://skamalj.github.io/agentstate-reducer/langgraph/stores/) | <span data-sort-value="178"><a href="https://pypi.org/project/langgraph-store-cosmosdb/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-cosmosdb/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`FirestoreStore`](https://skamalj.github.io/agentstate-reducer/langgraph/stores/) | <span data-sort-value="161"><a href="https://pypi.org/project/langgraph-store-firestore/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-firestore/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`GridGainCheckpointSaver`](https://pypi.org/project/langgraph-checkpoint-gridgain/) | <span data-sort-value="152"><a href="https://pypi.org/project/langgraph-checkpoint-gridgain/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-checkpoint-gridgain/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`UpstashStore`](https://github.com/Tghez/langgraph-store-upstash) | <span data-sort-value="102"><a href="https://pypi.org/project/langgraph-store-upstash/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-upstash/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`InspeximusStore`](https://dancenitra.github.io/inspeximus/) | <span data-sort-value="99"><a href="https://pypi.org/project/langgraph-store-inspeximus/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-inspeximus/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`MemtomemPipelineStore`](https://github.com/memtomem/memtomem/blob/main/packages/langchain-memtomem/README.md) | <span data-sort-value="82"><a href="https://pypi.org/project/langchain-memtomem/" target="_blank"><img src="https://static.pepy.tech/badge/langchain-memtomem/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`TypeDBStore`](https://typedb.com/docs) | <span data-sort-value="59"><a href="https://pypi.org/project/langgraph-store-typedb/" target="_blank"><img src="https://static.pepy.tech/badge/langgraph-store-typedb/month" alt="月下载量" class="rounded not-prose" /></a></span> |
| [`InMemoryByteStore`](/oss/integrations/stores/in_memory) | <span data-sort-value="-1">N/A</span> |
| [`LocalFileStore`](/oss/integrations/stores/file_system) | <span data-sort-value="-1">N/A</span> |
