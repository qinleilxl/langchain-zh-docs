---
title: "ChatDatabricks integration"
titleZh: "ChatDatabricks 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/databricks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatDatabricks 聊天模型。"
integration:
  name: ChatDatabricks
  pypi: databricks-langchain
  featured: true
  stream: true
  tool_calling: true
  structured_output: true
  multimodal: false
---

# ChatDatabricks 集成

> [Databricks](https://www.databricks.com/) 湖仓一体平台将数据、分析与 AI 整合在同一平台上。

本文简要介绍如何使用 Databricks [聊天模型](/oss/langchain/models)。

## 概览 {#overview}

`ChatDatabricks` 类封装托管在 [Databricks Model Serving](https://docs.databricks.com/en/machine-learning/model-serving/index.html) 上的聊天模型端点。此示例笔记本演示如何封装模型服务端点，并在 LangChain 应用中将其用作聊天模型。

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: |
| `ChatDatabricks` | `databricks-langchain` | 测试版 | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-databricks?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-databricks?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools/) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| ✅ | ✅ | ❌ | ❌ | ❌ |  ✅ | ✅ | ✅ | ❌ |

### 支持的方法 {#supported-methods}

`ChatDatabricks` 支持 `ChatModel` 的所有方法，包括异步 API。

### 端点要求 {#endpoint-requirement}

`ChatDatabricks` 封装的服务端点必须采用与 OpenAI 兼容的聊天输入输出格式（见[参考文档](https://mlflow.org/docs/latest/llms/deployments/index.html#chat)）。只要输入格式兼容，就可以在 [Databricks Model Serving](https://docs.databricks.com/en/machine-learning/model-serving/index.html) 托管的任意类型端点上使用 `ChatDatabricks`：

1. 基础模型：精选模型列表，如 DRBX、Llama3、Mixtral-8x7B 等。可直接在 Databricks 工作区使用这些端点，无需额外配置。
2. 自定义模型：您也可以通过 MLflow 将自定义模型部署到服务端点，
选择 LangChain、PyTorch、Transformers 等框架。
3. 外部模型：Databricks 端点也可以作为代理，调用托管在 Databricks 之外的模型，例如 OpenAI GPT-4 等专有模型服务。

## 配置 {#setup}

要访问 Databricks 模型，请创建 Databricks 账号，安装所需软件包；如果在 Databricks 工作区之外运行，还需设置凭据。

### 凭据（仅在 Databricks 工作区外运行时需要） {#credentials-only-if-you-are-outside-databricks}

如果 LangChain 应用在 Databricks 内运行，可以跳过此步骤。

否则，需要手动将 Databricks 工作区主机名和个人访问令牌分别设为 `DATABRICKS_HOST` 和 `DATABRICKS_TOKEN` 环境变量。获取访问令牌的方法请参阅[身份验证文档](https://docs.databricks.com/en/dev-tools/auth/index.html#databricks-personal-access-tokens)。

```python
import getpass
import os

os.environ["DATABRICKS_HOST"] = "https://your-workspace.cloud.databricks.com"
if "DATABRICKS_TOKEN" not in os.environ:
    os.environ["DATABRICKS_TOKEN"] = getpass.getpass(
        "Enter your Databricks access token: "
    )
```

```text
Enter your Databricks access token:  ········
```

### 安装 {#installation}

LangChain Databricks 集成由 `databricks-langchain` 软件包提供。

```python
pip install -qU databricks-langchain
```

首先演示如何用 `ChatDatabricks` 查询托管在基础模型端点上的 DBRX-instruct 模型。

不同类型的端点设置方式略有不同，但端点一旦就绪，用 `ChatDatabricks` 查询的方法相同。笔记本末尾还给出了其他端点类型的示例。

## 实例化 {#instantiation}

```python
from databricks_langchain import ChatDatabricks

chat_model = ChatDatabricks(
    endpoint="databricks-dbrx-instruct",
    temperature=0.1,
    max_tokens=256,
)
```

## 调用 {#invocation}

```python
chat_model.invoke("What is MLflow?")
```

```text
AIMessage(content='MLflow is an open-source platform for managing end-to-end machine learning workflows. It was introduced by Databricks in 2018. MLflow provides tools for tracking experiments, packaging and sharing code, and deploying models. It is designed to work with any machine learning library and can be used in a variety of environments, including local machines, virtual machines, and cloud-based clusters. MLflow aims to streamline the machine learning development lifecycle, making it easier for data scientists and engineers to collaborate and deploy models into production.', response_metadata={'prompt_tokens': 229, 'completion_tokens': 104, 'total_tokens': 333}, id='run-d3fb4d06-3e10-4471-83c9-c282cc62b74d-0')
```

```python
# You can also pass a list of messages
messages = [
    ("system", "You are a chatbot that can answer questions about Databricks."),
    ("user", "What is Databricks Model Serving?"),
]
chat_model.invoke(messages)
```

```text
AIMessage(content='Databricks Model Serving is a feature of the Databricks platform that allows data scientists and engineers to easily deploy machine learning models into production. With Model Serving, you can host, manage, and serve machine learning models as APIs, making it easy to integrate them into applications and business processes. It supports a variety of popular machine learning frameworks, including TensorFlow, PyTorch, and scikit-learn, and provides tools for monitoring and managing the performance of deployed models. Model Serving is designed to be scalable, secure, and easy to use, making it a great choice for organizations that want to quickly and efficiently deploy machine learning models into production.', response_metadata={'prompt_tokens': 35, 'completion_tokens': 130, 'total_tokens': 165}, id='run-b3feea21-223e-4105-8627-41d647d5ccab-0')
```

## 串联调用 {#chaining}

和其他聊天模型一样，`ChatDatabricks` 也可以用于更复杂的调用链。

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a chatbot that can answer questions about {topic}.",
        ),
        ("user", "{question}"),
    ]
)

chain = prompt | chat_model
chain.invoke(
    {
        "topic": "Databricks",
        "question": "What is Unity Catalog?",
    }
)
```

```text
AIMessage(content="Unity Catalog is a new data catalog feature in Databricks that allows you to discover, manage, and govern all your data assets across your data landscape, including data lakes, data warehouses, and data marts. It provides a centralized repository for storing and managing metadata, data lineage, and access controls for all your data assets. Unity Catalog enables data teams to easily discover and access the data they need, while ensuring compliance with data privacy and security regulations. It is designed to work seamlessly with Databricks' Lakehouse platform, providing a unified experience for managing and analyzing all your data.", response_metadata={'prompt_tokens': 32, 'completion_tokens': 118, 'total_tokens': 150}, id='run-82d72624-f8df-4c0d-a976-919feec09a55-0')
```

## 调用（流式输出） {#invocation-streaming}

```python
stream = chat_model.stream_events("How are you?", version="v3")
for token in stream.text:
    print(token, end="|")
```

```text
I|'m| an| AI| and| don|'t| have| feelings|,| but| I|'m| here| and| ready| to| assist| you|.| How| can| I| help| you| today|?|
```

## 异步调用 {#async-invocation}

```python
import asyncio

country = ["Japan", "Italy", "Australia"]
futures = [chat_model.ainvoke(f"Where is the capital of {c}?") for c in country]
await asyncio.gather(*futures)
```

## 工具调用 {#tool-calling}

ChatDatabricks 支持与 OpenAI 兼容的工具调用 API。您可以描述工具及其参数，让模型返回一个 JSON 对象，指明调用哪个工具并提供相应输入。这有助于构建使用工具的调用链与智能体，也可用来获取模型的结构化输出。

通过 `ChatDatabricks.bind_tools`，可以将 Pydantic 类、字典形式的模式、LangChain 工具，甚至普通函数作为工具传给模型。底层会将它们转换为与 OpenAI 兼容的工具模式，格式如下：

```
{
    "name": "...",
    "description": "...",
    "parameters": {...}  # JSONSchema
}
```

并在每次调用模型时传入。

```python
from pydantic import BaseModel, Field


class GetWeather(BaseModel):
    """Get the current weather in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


class GetPopulation(BaseModel):
    """Get the current population in a given location"""

    location: str = Field(description="The city and state, e.g. San Francisco, CA")


llm_with_tools = chat_model.bind_tools([GetWeather, GetPopulation])
ai_msg = llm_with_tools.invoke(
    "Which city is hotter today and which is bigger: LA or NY?"
)
print(ai_msg.tool_calls)
```

## 封装自定义模型端点 {#wrapping-custom-model-endpoint}

前提条件：

* 已通过 MLflow 注册大语言模型并部署到 [Databricks 服务端点](https://docs.databricks.com/machine-learning/model-serving/index.html)。端点必须采用与 OpenAI 兼容的聊天输入输出格式（见[参考文档](https://mlflow.org/docs/latest/llms/deployments/index.html#chat)）。
* 您拥有该端点的 [“Can Query”查询权限](https://docs.databricks.com/security/auth-authz/access-control/serving-endpoint-acl.html)。

端点就绪后，用法与基础模型端点完全相同。

```python
chat_model_custom = ChatDatabricks(
    endpoint="YOUR_ENDPOINT_NAME",
    temperature=0.1,
    max_tokens=256,
)

chat_model_custom.invoke("How are you?")
```

## 封装外部模型 {#wrapping-external-models}

前提条件：创建代理端点

首先创建一个新的 Databricks 服务端点，用来将请求转发到目标外部模型。为外部模型创建代理端点通常很快。

这需要先在 Databricks 密钥管理器中注册 OpenAI API 密钥，方法如下：

```sh
# Replace `<scope>` with your scope
databricks secrets create-scope <scope>
databricks secrets put-secret <scope> openai-api-key --string-value $OPENAI_API_KEY
```

有关如何设置 Databricks CLI 并管理密钥，请参阅 [Databricks 密钥文档](https://docs.databricks.com/en/security/secrets/secrets.html)。

```python
from mlflow.deployments import get_deploy_client

client = get_deploy_client("databricks")

secret = "secrets/<scope>/openai-api-key"  # replace `<scope>` with your scope
endpoint_name = "my-chat"  # rename this if my-chat already exists
client.create_endpoint(
    name=endpoint_name,
    config={
        "served_entities": [
            {
                "name": "my-chat",
                "external_model": {
                    "name": "gpt-3.5-turbo",
                    "provider": "openai",
                    "task": "llm/v1/chat",
                    "openai_config": {
                        "openai_api_key": "{{" + secret + "}}",
                    },
                },
            }
        ],
    },
)
```

端点状态为“Ready”（就绪）后，即可像查询其他类型的端点一样进行查询。

```python
chat_model_external = ChatDatabricks(
    endpoint=endpoint_name,
    temperature=0.1,
    max_tokens=256,
)
chat_model_external.invoke("How to use Databricks?")
```

## Databricks 上的函数调用 {#function-calling-on-databricks}

Databricks 的函数调用与 OpenAI 兼容，但仅在通过 Foundation Model APIs 提供模型服务时可用。

支持的模型请参阅 [Databricks 函数调用简介](https://docs.databricks.com/en/machine-learning/model-serving/function-calling.html#supported-models)。

```python
llm = ChatDatabricks(endpoint="databricks-meta-llama-3-70b-instruct")
tools = [
    {
        "type": "function",
        "function": {
            "name": "get_current_weather",
            "description": "Get the current weather in a given location",
            "parameters": {
                "type": "object",
                "properties": {
                    "location": {
                        "type": "string",
                        "description": "The city and state, e.g. San Francisco, CA",
                    },
                    "unit": {"type": "string", "enum": ["celsius", "fahrenheit"]},
                },
            },
        },
    }
]

# supported tool_choice values: "auto", "required", "none", function name in string format,
# or a dictionary as {"type": "function", "function": {"name": <<tool_name>>}}
model = llm.bind_tools(tools, tool_choice="auto")

messages = [{"role": "user", "content": "What is the current temperature of Chicago?"}]
print(model.invoke(messages))
```

要在调用链中使用 UC 函数，请参阅 [Databricks Unity Catalog](/oss/integrations/tools/databricks)。

---

## API 参考 {#api-reference}

有关 `ChatDatabricks` 所有功能和配置的详细文档，请参阅 [API 参考](https://api-docs.databricks.com/python/databricks-ai-bridge/latest/databricks_langchain.html#databricks_langchain.ChatDatabricks)。
