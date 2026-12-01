---
title: "Elasticsearch integrations"
titleZh: "Elasticsearch 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/elasticsearch"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Elasticsearch。"
---

# Elasticsearch 集成

> [Elasticsearch](https://www.elastic.co/elasticsearch/) 是一个分布式 RESTful 搜索和分析引擎。
> 它提供支持多租户的分布式全文搜索，具有 HTTP Web 接口，
> 并支持无固定模式的 JSON 文档。

## 安装与配置 {#installation-and-setup}

### 配置 Elasticsearch {#setup-elasticsearch}

有两种方式可以开始使用 Elasticsearch：

#### 在本机安装 Elasticsearch {#install-elasticsearch-on-your-local-machine}

开发和测试时，在本地运行 Elasticsearch 最简单的方法是使用 [start-local](https://github.com/elastic/start-local) 脚本。只需要执行一行命令，脚本就会通过 Docker 配置 Elasticsearch。

```bash
curl -fsSL https://elastic.co/start-local | sh
```

此命令会创建 `elastic-start-local` 文件夹。按以下方式启动 Elasticsearch：

```bash
cd elastic-start-local
./start.sh
```

可通过 `http://localhost:9200` 访问 Elasticsearch。`elastic` 用户的密码和 API 密钥会自动生成，并保存在 `elastic-start-local` 文件夹中的 `.env` 文件。

若只需要 Elasticsearch 而不需要 Kibana，可以使用 `--esonly` 选项：

```bash
curl -fsSL https://elastic.co/start-local | sh -s -- --esonly
```

> [!NOTE]
>
> start-local 配置仅用于本地测试，不应在生产环境中使用。生产安装请参阅官方 [Elasticsearch 文档](https://www.elastic.co/guide/en/elasticsearch/reference/current/install-elasticsearch.html)。


#### 在 Elastic Cloud 上部署 Elasticsearch {#deploy-elasticsearch-on-elastic-cloud}

`Elastic Cloud` 是托管的 Elasticsearch 服务。可注册[免费试用](https://cloud.elastic.co/registration?utm_source=langchain&utm_content=documentation)。

### 安装客户端 {#install-client}

```bash pip
pip install elasticsearch
pip install langchain-elasticsearch
```

```bash uv
uv add elasticsearch
uv add langchain-elasticsearch
```

## 嵌入模型 {#embedding-models}

请参阅[使用示例](/oss/integrations/embeddings/elasticsearch)。

```python
from langchain_elasticsearch import ElasticsearchEmbeddings
```

## 向量存储 {#vector-store}

请参阅[使用示例](/oss/integrations/vectorstores/elasticsearch)。

```python
from langchain_elasticsearch import ElasticsearchStore
```

## 检索器 {#retrievers}

### ElasticsearchRetriever {#elasticsearchretriever}

`ElasticsearchRetriever` 可通过 Query DSL 灵活访问
Elasticsearch 的所有功能。

请参阅[使用示例](/oss/integrations/retrievers/elasticsearch_retriever)。

```python
from langchain_elasticsearch import ElasticsearchRetriever
```

## 大语言模型缓存 {#llm-cache}

```python
from langchain_elasticsearch import ElasticsearchCache
```

## 字节存储 {#byte-store}

请参阅[使用示例](/oss/integrations/stores/elasticsearch)。

```python
from langchain_elasticsearch import ElasticsearchEmbeddingsCache
```

## 链 {#chain}

这条链用于与 Elasticsearch 数据库交互。

```python
from langchain_classic.chains.elasticsearch_database import ElasticsearchDatabaseChain
```
