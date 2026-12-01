---
title: "MongoDB integrations"
titleZh: "MongoDB 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/mongodb"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 MongoDB。"
---

# MongoDB 集成

> [MongoDB](https://www.mongodb.com/) 是一个面向文档的 NoSQL 数据库，支持采用动态模式的类 JSON 文档。既可以自行部署，也可以使用 MongoDB 提供的全托管云数据库 [MongoDB Atlas](https://www.mongodb.com/docs/atlas/)。

无论是自托管还是通过 Atlas 集成，都需要安装 `langchain-mongodb`。你可以在自己的基础设施上运行 MongoDB，也可以用 Atlas 获得全托管云服务。数据模型以灵活的模式存储类 JSON 文档，可随应用需求变化。

## 安装与配置 {#installation-and-setup}

安装 Python 软件包：

```bash pip
pip install langchain-mongodb
```

```bash uv
uv add langchain-mongodb
```

### 获取 MongoDB 连接字符串 {#get-your-mongodb-connection-string}

与 LangChain 集成前，需要运行中的 MongoDB 实例及对应的连接字符串。请选择适合你环境的部署方式。

#### MongoDB Atlas {#mongodb-atlas}

MongoDB Atlas 是 MongoDB 的全托管云数据库，支持 AWS、Azure 和 GCP。生产部署推荐使用 Atlas；向量搜索、全文搜索和混合搜索等 Atlas 专有的 LangChain 集成也要求使用 Atlas。

1. [注册免费的 Atlas 账号](https://www.mongodb.com/cloud/atlas/register)，并部署一个集群。
2. 在 Atlas 界面中，打开你的集群，选择 “Connect”（连接），获取连接字符串。

连接字符串示例：

```python
MONGODB_ATLAS_URI = "mongodb+srv://<username>:<password>@<cluster-url>/"
```

#### 自托管 MongoDB {#self-managed-mongodb}

可在本地基础设施、私有云或本地开发环境中自行部署 MongoDB。MongoDB 提供两种自托管版本：

- **社区版：** 免费开源，适用于本地开发和小规模部署。[下载社区版](https://www.mongodb.com/try/download/community)。
- **高级企业版：** 面向在本地运行的生产部署，提供高级安全和管理功能。[下载高级企业版](https://www.mongodb.com/try/download/enterprise)。

要确认你的部署类型适用的连接字符串格式，请参阅 [MongoDB 连接字符串文档](https://www.mongodb.com/docs/manual/reference/connection-string/)。

本地连接字符串示例：

```python
MONGODB_URI = "mongodb://localhost:27017/"
```

## 可用集成 {#available-integrations}

### 短期与长期记忆 {#short-term-and-long-term-memory}

可将 MongoDB 用作智能体记忆的持久化后端：

- [使用 MongoDB Atlas 实现短期记忆](/oss/integrations/memory/mongodb-short-term-memory)（`MongoDBSaver` 检查点保存器）
- [使用 MongoDB Atlas 实现长期记忆](/oss/integrations/memory/mongodb-long-term-memory)（`MongoDBStore`）

### 模型缓存 {#model-cache}

`MongoDBCache` 在 MongoDB 中缓存大语言模型响应，无需搜索索引或 Atlas 部署。自托管和 Atlas 均受支持。

```python
from langchain_mongodb.cache import MongoDBCache
```

### MongoDB Atlas 集成 {#mongodb-atlas-integrations}

以下集成需要 MongoDB Atlas。可通过 LangChain 使用 MongoDB Atlas 实现向量搜索、检索和语义缓存：

- **向量存储：** `MongoDBAtlasVectorSearch` 在 MongoDB 中存储嵌入，支持语义搜索、筛选搜索和混合搜索（向量检索加 BM25 全文检索）。请参阅 [MongoDB Atlas 向量存储指南](/oss/integrations/vectorstores/mongodb_atlas)。
- **检索器：** `MongoDBAtlasFullTextSearchRetriever` 和 `MongoDBAtlasHybridSearchRetriever` 支持全文检索和结合向量与关键词的检索。请参阅 [MongoDB Atlas 检索器指南](/oss/integrations/retrievers/mongodb_atlas)。
- **语义缓存：** `MongoDBAtlasSemanticCache` 依托 Atlas Vector Search，按语义相似度检索缓存中的大语言模型响应。

导入方法和使用示例请参阅 [MongoDB Atlas 集成](/oss/integrations/providers/mongodb_atlas)。
