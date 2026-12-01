---
title: "Timbr integrations"
titleZh: "Timbr 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/timbr"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Timbr。"
---

# Timbr 集成

> 什么是 `Timbr`？

> - Timbr 是一个**语义 SQL 知识图谱平台**，专门通过本体驱动的语义层连接数据。
> - Timbr 允许用贴近业务的语言表示和查询数据，适合处理复杂的数据关系和业务逻辑。
> - Timbr 可以**将自然语言转换成 SQL**，让你用普通英文查询数据。
> - Timbr 支持高性能**语义数据查询**，适用于生产级分析和商业智能。

> 请访问 [Timbr 网站](https://docs.timbr.ai/doc/docs/getting-started/intro-timbr/)开始使用。

## 安装与配置 {#installation-and-setup}

- 运行 `pip install langchain-timbr`，安装 Python SDK。

### 可选：安装时指定 LLM 提供商 {#optional-install-with-selected-llm-provider}

从 openai、anthropic、google、azure_openai、snowflake、databricks、vertex_ai 中任选一项（或选择 'all'）。

```bash
pip install 'langchain-timbr[<your selected providers, separated by comma without spaces>]'
```

## 语义 SQL 查询 {#semantic-sql-queries}

Timbr 提供了对其语义层的封装，可根据自然语言输入生成 SQL 语句，并从知识图谱中检索相关信息。

```python
from langchain_timbr import create_timbr_sql_agent, ExecuteTimbrQueryChain, GenerateTimbrSqlChain
```

请参阅[使用示例](/oss/integrations/graphs/timbr)。
