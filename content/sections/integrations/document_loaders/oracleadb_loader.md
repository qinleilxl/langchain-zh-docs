---
title: "Oracle autonomous database integration"
titleZh: "Oracle Autonomous Database 文档加载器集成"
source: "https://docs.langchain.com/oss/python/integrations/document_loaders/oracleadb_loader"
status: "translated"
descriptionZh: "使用 LangChain 接入 Oracle Autonomous Database 文档加载器。"
integration:
  name: Oracle autonomous database
  pypi: langchain-oracledb
---

# Oracle Autonomous Database 文档加载器集成


Oracle Autonomous Database 是一款云数据库，使用机器学习自动完成数据库调优、安全管理、备份、更新等传统上由 DBA 执行的日常任务。

本笔记本介绍如何从 Oracle Autonomous Database 加载文档。

## 前提条件 {#prerequisites}

需要一个支持 `python-oracledb` 默认 `'Thin'` 模式连接的数据库。Oracle Autonomous Database 支持该模式，详情见 [`python-oracledb` 架构](https://python-oracledb.readthedocs.io/en/latest/user_guide/introduction.html#architecture)。

使用此集成需要安装 `langchain-oracledb`。

`python-oracledb` 驱动会作为 langchain-oracledb 的依赖自动安装。

```python
# python -m pip install -U langchain-oracledb
```

## 操作步骤 {#instructions}

```python
from langchain_oracledb.document_loaders import OracleAutonomousDatabaseLoader
from settings import s
```

使用双向 TLS 身份验证（mTLS）时，建立连接需要 wallet_location 和 wallet_password 参数。请参阅 python-oracledb 文档[连接到 Oracle Cloud Autonomous Database](https://python-oracledb.readthedocs.io/en/latest/user_guide/connection_handling.html#connecting-to-oracle-cloud-autonomous-databases)。

```python
SQL_QUERY = "select prod_id, time_id from sh.costs fetch first 5 rows only"

doc_loader_1 = OracleAutonomousDatabaseLoader(
    query=SQL_QUERY,
    user=s.USERNAME,
    password=s.PASSWORD,
    schema=s.SCHEMA,
    config_dir=s.CONFIG_DIR,
    wallet_location=s.WALLET_LOCATION,
    wallet_password=s.PASSWORD,
    dsn=s.DSN,
)
doc_1 = doc_loader_1.load()

doc_loader_2 = OracleAutonomousDatabaseLoader(
    query=SQL_QUERY,
    user=s.USERNAME,
    password=s.PASSWORD,
    schema=s.SCHEMA,
    dsn=s.DSN,
    wallet_location=s.WALLET_LOCATION,
    wallet_password=s.PASSWORD,
)
doc_2 = doc_loader_2.load()
```

使用单向 TLS 身份验证时，只需数据库凭据和连接字符串即可建立连接。下面的示例还演示了如何通过 `parameters` 参数传递绑定变量的值。

```python
SQL_QUERY = "select channel_id, channel_desc from sh.channels where channel_desc = :1 fetch first 5 rows only"

doc_loader_3 = OracleAutonomousDatabaseLoader(
    query=SQL_QUERY,
    user=s.USERNAME,
    password=s.PASSWORD,
    schema=s.SCHEMA,
    config_dir=s.CONFIG_DIR,
    dsn=s.DSN,
    parameters=["Direct Sales"],
)
doc_3 = doc_loader_3.load()

doc_loader_4 = OracleAutonomousDatabaseLoader(
    query=SQL_QUERY,
    user=s.USERNAME,
    password=s.PASSWORD,
    schema=s.SCHEMA,
    dsn=s.DSN,
    parameters=["Direct Sales"],
)
doc_4 = doc_loader_4.load()
```
