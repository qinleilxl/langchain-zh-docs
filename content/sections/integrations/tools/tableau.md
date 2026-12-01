---
title: "Tableau integration"
titleZh: "Tableau 工具集成"
source: "https://docs.langchain.com/oss/python/integrations/tools/tableau"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Tableau 工具。"
integration:
  name: Tableau
  pypi: langchain-tableau
---

# Tableau 工具集成



本指南简要介绍如何开始使用 [Tableau](https://help.tableau.com/current/api/vizql-data-service/en-us/index.html)。

### 概览 {#overview}

Tableau 的 VizQL Data Service（VDS）让开发者能够以编程方式访问 Tableau 中已发布的数据源，把企业的业务语义用于自定义工作负载或应用，包括 AI 智能体。simple_datasource_qa 工具将 VDS 接入 LangChain 框架。本笔记本演示如何用它构建能够基于企业语义模型回答分析问题的智能体。

可关注 [tableau-langchain](https://github.com/Tab-SE/tableau_langchain) 项目，了解即将推出的更多工具。

#### 配置 {#setup}

请确保满足以下要求：

1. 运行 Python 3.12.2 或更高版本。
2. 可以访问一个 Tableau Cloud 或 Tableau Server 环境，且其中至少有 1 个已发布的数据源。

先根据需要安装或导入所需软件包。

```python
# pip install langchain-openai
```

```python
# pip install langgraph
```

```python
# pip install langchain-tableau --upgrade
```

```text
Requirement already satisfied: regex>=2022.1.18 in /Users/joe.constantino/.pyenv/versions/3.12.2/lib/python3.12/site-packages (from tiktoken<1,>=0.7->langchain-openai->langchain-tableau) (2024.11.6)
Requirement already satisfied: httpcore==1.* in /Users/joe.constantino/.pyenv/versions/3.12.2/lib/python3.12/site-packages (from httpx>=0.25.2->langgraph-sdk<0.2.0,>=0.1.42->langgraph->langchain-tableau) (1.0.7)
Requirement already satisfied: h11<0.15,>=0.13 in /Users/joe.constantino/.pyenv/versions/3.12.2/lib/python3.12/site-packages (from httpcore==1.*->httpx>=0.25.2->langgraph-sdk<0.2.0,>=0.1.42->langgraph->langchain-tableau) (0.14.0)
```

注意：可能需要重启内核才能使用更新后的软件包。

### 凭据 {#credentials}

可以像本文档中的多个示例一样显式设置环境变量。如果未提供相关参数，simple_datasource_qa 工具会尝试从环境变量自动读取。

对于要查询的数据源，请在 Tableau 中更新 VizqlDataApiAccess 权限，允许 VDS API 通过 REST 访问该数据源。详情参见 [Tableau 权限与功能](https://help.tableau.com/current/server/en-us/permissions_capabilities.htm#data-sources)。

```python
# langchain package imports
from langchain_openai import ChatOpenAI

# langchain_tableau and langgraph imports
from langchain_tableau.tools.simple_datasource_qa import initialize_simple_datasource_qa
from langchain.agents import create_agent
```

## 身份验证变量 {#authentication-variables}

可以像本手册中的多个示例一样显式设置环境变量。如果未提供相关参数，simple_datasource_qa 工具会尝试从环境变量自动读取。

对于所选数据源，请在 Tableau 中更新 VizqlDataApiAccess 权限，允许 VDS API 通过 REST 访问它。详情参见 [Tableau 权限与功能](https://help.tableau.com/current/server/en-us/permissions_capabilities.htm#data-sources)。


```python
import os

from dotenv import load_dotenv

load_dotenv()

tableau_server = "https://stage-dataplane2.tableau.sfdc-shbmgi.svc.sfdcfc.net/"  # replace with your Tableau server name
tableau_site = "vizqldataservicestage02"  # replace with your Tableau site
tableau_jwt_client_id = os.getenv(
    "TABLEAU_JWT_CLIENT_ID"
)  # a JWT client ID (obtained through Tableau's admin UI)
tableau_jwt_secret_id = os.getenv(
    "TABLEAU_JWT_SECRET_ID"
)  # a JWT secret ID (obtained through Tableau's admin UI)
tableau_jwt_secret = os.getenv(
    "TABLEAU_JWT_SECRET"
)  # a JWT secret ID (obtained through Tableau's admin UI)
tableau_api_version = "3.21"  # the current Tableau REST API Version
tableau_user = "joe.constantino@salesforce.com"  # enter the username querying the target Tableau Data Source

# For this cookbook we are connecting to the Superstore dataset that comes by default with every Tableau server
datasource_luid = (
    "0965e61b-a072-43cf-994c-8c6cf526940d"  # the target data source for this Tool
)
model_provider = "openai"  # the name of the model provider you are using for your Agent
# Add variables to control LLM models for the Agent and Tools
os.environ["OPENAI_API_KEY"]  # set your model API key as an environment variable
tooling_llm_model = "gpt-5.4-mini"
```

## 实例化 {#instantiation}

initialize_simple_datasource_qa 用于初始化 LangGraph 的 [simple_datasource_qa](https://github.com/Tab-SE/tableau_langchain/blob/3ff9047414479cd55d797c18a78f834d57860761/pip_package/langchain_tableau/tools/simple_datasource_qa.py#L101) 工具，可用来基于 Tableau 数据源进行分析问答。

该初始化函数会：

1. 使用 Tableau 的已连接应用框架，通过 JWT 向 Tableau 进行身份验证。所有必需变量都必须在运行时定义或通过环境变量提供。
2. 异步查询 datasource_luid 变量所指定的目标数据源的字段元数据。
3. 根据目标数据源的元数据，将自然语言问题转换为 VDS query-datasource 请求所需的 JSON 查询载荷。
4. 向 VDS 发出 POST 请求。
5. 格式化查询结果，并以结构化响应返回。

```python
# Initialize simple_datasource_qa for querying Tableau Datasources through VDS
analyze_datasource = initialize_simple_datasource_qa(
    domain=tableau_server,
    site=tableau_site,
    jwt_client_id=tableau_jwt_client_id,
    jwt_secret_id=tableau_jwt_secret_id,
    jwt_secret=tableau_jwt_secret,
    tableau_api_version=tableau_api_version,
    tableau_user=tableau_user,
    datasource_luid=datasource_luid,
    tooling_llm_model=tooling_llm_model,
    model_provider=model_provider,
)

# load the List of Tools to be used by the Agent. In this case we will just load our data source Q&A tool.
tools = [analyze_datasource]
```

## 调用：LangGraph 示例 {#invocation---langgraph-example}

先初始化选定的大语言模型。再使用 LangGraph 的智能体构造类定义智能体，并传入与目标数据源相关的查询来调用它。

```python
from IPython.display import Markdown, display

model = ChatOpenAI(model="gpt-6.1-sol", temperature=0)

tableauAgent = create_agent(model, tools)

# Run the agent
messages = tableauAgent.invoke(
    {
        "messages": [
            (
                "human",
                "what's going on with table sales?",
            )
        ]
    }
)
messages
# display(Markdown(messages['messages'][3].content)) #display a nicely formatted answer for successful generations
```
