---
title: "Redis integrations"
titleZh: "Redis 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/redis"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Redis。"
---

# Redis 集成

> [Redis（Remote Dictionary Server）](https://en.wikipedia.org/wiki/Redis) 是一个开源内存存储系统，
> 可用作分布式内存键值数据库、缓存和消息代理，并支持可选的数据持久化。
> 由于所有数据都保存在内存中，加上其自身设计，`Redis` 提供低延迟读写，
> 特别适合需要缓存的场景。Redis 是最流行的 NoSQL 数据库，
> 也是最流行的数据库之一。

本页介绍如何在 LangChain 中使用 [Redis](https://redis.com) 生态系统。
首先说明如何安装和配置，再介绍各个 Redis 封装。

## 安装与配置 {#installation-and-setup}

安装 Python SDK 和 LangChain 的 Redis 集成：

```bash pip
pip install redis langchain-redis
```

```bash uv
uv add redis langchain-redis
```

可以用 Docker 在本地运行 Redis：

```bash
docker run --name langchain-redis -d -p 6379:6379 redis redis-server --save 60 1 --loglevel warning
```

停止容器：

```bash
docker stop langchain-redis
```

重新启动容器：

```bash
docker start langchain-redis
```

### 连接 {#connections}

连接数据库需要 Redis URL 连接字符串。它既可用于连接独立的 Redis 服务器，
也可用于连接启用了复制和 Redis Sentinel 的高可用部署。

#### Redis 独立服务器连接 URL {#redis-standalone-connection-url}
独立的 `Redis` 服务器可使用官方 Redis 连接 URL 格式，参见 Python Redis 模块的
“from_url()” 方法文档 [Redis.from_url](https://redis.readthedocs.io/en/stable/connections.html#redis.Redis.from_url)。

示例：`redis_url = "redis://:secret-pass@localhost:6379/0"`

#### Redis Sentinel 连接 URL {#redis-sentinel-connection-url}

使用 [Redis Sentinel 部署](https://redis.io/docs/management/sentinel/)时，连接协议为 “redis+sentinel”。
目前没有用于 Sentinel 的官方连接 URL，因此这里使用一种非官方扩展，
补充 IANA 已注册的正式协议。

示例：`redis_url = "redis+sentinel://:secret-pass@sentinel-host:26379/mymaster/0"`

格式为 `redis+sentinel://$USERNAME:$PASSWORD@$HOST_OR_IP:$PORT/$SERVICE_NAME/$DB_NUMBER`。
若未显式设置，默认值为 “service-name = mymaster” 和 “db-number = 0”。
service-name 是在 Sentinel 中配置的 Redis 服务器监控组名称。

目前的 URL 格式只允许在连接字符串中指定一个 Sentinel 主机，不能传入列表。
如果启用了密码，Redis 服务器和 Sentinel 必须配置相同的密码。

#### Redis 集群连接 URL {#redis-cluster-connection-url}

目前，所有需要 “redis_url” 参数的方法均不支持 Redis 集群。
要使用 Redis 集群，只能选用接受预配置 Redis 客户端的 LangChain 类，例如 `RedisCache`
（见下方示例）。

## 缓存 {#cache}

缓存封装让 [Redis](https://redis.io) 可用作远程低延迟内存缓存，保存大语言模型的提示和响应。

### 标准缓存 {#standard-cache}
标准缓存是全球 [Redis 开源版](https://redis.io)和[企业版](https://redis.com)用户在生产环境中最常见的用法之一。

```python
from langchain_redis import RedisCache
```

让大语言模型使用此缓存：
```python
from langchain_core.globals import set_llm_cache
import redis

redis_client = redis.Redis.from_url(...)
set_llm_cache(RedisCache(redis_client))
```

### 语义缓存 {#semantic-cache}
语义缓存按用户输入与先前缓存结果之间的语义相似度检索缓存的提示。底层同时将 Redis 用作缓存和向量存储。

```python
from langchain_redis import RedisSemanticCache
```

让大语言模型使用此缓存：
```python
from langchain_core.globals import set_llm_cache
import redis

# use any embedding provider...
from tests.integration_tests.vectorstores.fake_embeddings import FakeEmbeddings

redis_url = "redis://localhost:6379"

set_llm_cache(RedisSemanticCache(
    embedding=FakeEmbeddings(),
    redis_url=redis_url
))
```

## 向量存储 {#vector-store}

Redis 提供向量存储集成，支持低延迟检索、元数据筛选、最大边际相关性（MMR）、全文和向量混合搜索。

```python
from langchain_redis import RedisVectorStore
```

详细步骤见 [Redis 向量存储集成指南](/oss/integrations/vectorstores/redis)。

## 检索器 {#retriever}

Redis 向量存储检索器封装将向量存储类用作通用接口，
支持低延迟文档检索。要创建检索器，只需在基础向量存储类上
调用 `.as_retriever()`。
