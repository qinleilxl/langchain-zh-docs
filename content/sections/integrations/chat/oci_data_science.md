---
title: "ChatOCIModelDeployment integration"
titleZh: "ChatOCIModelDeployment 集成"
source: "https://docs.langchain.com/oss/python/integrations/chat/oci_data_science"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 ChatOCIModelDeployment 聊天模型。"
integration:
  name: ChatOCIModelDeployment
  pypi: langchain-oci
  stream: true
---

# ChatOCIModelDeployment 集成

本文介绍如何使用 OCIModelDeployment [聊天模型](/oss/langchain/models)。`ChatOCIModelDeployment` 的所有功能和配置请参阅 [langchain-oci 软件包文档](https://github.com/oracle/langchain-oracle/tree/main/libs/oci)。

[OCI Data Science](https://docs.oracle.com/en-us/iaas/data-science/using/home.htm) 是全托管、无服务器的平台，供数据科学团队在 Oracle Cloud Infrastructure 上构建、训练和管理机器学习模型。您可借助 [AI Quick Actions](https://blogs.oracle.com/ai-and-datascience/post/ai-quick-actions-in-oci-data-science) 将大语言模型部署到 [OCI Data Science Model Deployment Service](https://docs.oracle.com/en-us/iaas/data-science/using/model-dep-about.htm)，并选择 vLLM 或 TGI 等常用推理框架。模型部署端点默认兼容 OpenAI API 协议。

> 最新更新、示例和实验性功能请参阅 [ADS 与 LangChain 的集成文档](https://accelerated-data-science.readthedocs.io/en/latest/user_guide/large_language_model/langchain_models.html)。

## 概览 {#overview}

### 集成详情 {#integration-details}

| 类 | 软件包 | 可序列化 | JS 支持 | 下载量 | 版本 |
| :--- | :--- | :---: |  :---: | :---: | :---: |
| [`ChatOCIModelDeployment`](https://github.com/oracle/langchain-oracle/tree/main/libs/oci) | [`langchain-oci`](https://pypi.org/project/langchain-oci/) | 测试版 | ❌ | ![PyPI - 下载量](https://img.shields.io/pypi/dm/langchain-oci?style=flat-square&label=%20) | ![PyPI - 版本](https://img.shields.io/pypi/v/langchain-oci?style=flat-square&label=%20) |

### 模型功能 {#model-features}

| [工具调用](/oss/langchain/tools) | [结构化输出](/oss/langchain/structured-output) | [图像输入](/oss/langchain/messages#multimodal) | 音频输入 | 视频输入 | [逐令牌流式输出](/oss/langchain/streaming/) | 原生异步 | [令牌用量](/oss/langchain/models#token-usage) | [对数概率](/oss/langchain/models#log-probabilities) |
| :---: | :---: | :---: |  :---: | :---: | :---: | :---: | :---: | :---: |
| 视模型而定 | 视模型而定 | 视模型而定 | 视模型而定 | 视模型而定 | ✅ | ✅ | ✅ | ✅ |

工具调用、结构化输出和多模态输入等功能取决于具体部署的模型。

## 配置 {#setup}

要使用 `ChatOCIModelDeployment`，请部署一个提供聊天补全端点的聊天模型，然后安装 `langchain-oci` 和 `oracle-ads` 软件包。

您可以使用 [AI Quick Actions](https://github.com/oracle-samples/oci-data-science-ai-samples/blob/main/ai-quick-actions/model-deployment-tips.md)，通过 OCI Data Science Model Deployment 部署基础模型。更多部署示例见 [Oracle GitHub 示例仓库](https://github.com/oracle-samples/oci-data-science-ai-samples/tree/main/ai-quick-actions)。

### 访问策略 {#policies}

请确认具备访问 OCI Data Science Model Deployment 端点所需的[策略](https://docs.oracle.com/en-us/iaas/data-science/using/model-dep-policies-auth.htm#model_dep_policies_auth__predict-endpoint)。

### 凭据 {#credentials}

可通过 Oracle ADS 设置身份验证。在 OCI Data Science Notebook 会话中，可使用资源主体访问其他 OCI 资源。

```python
import ads

# Set authentication through ads
# Use resource principal are operating within a
# OCI service that has resource principal based
# authentication configured
ads.set_auth("resource_principal")
```

也可使用下列环境变量配置凭据。例如，使用特定配置文件中的 API 密钥：

```python
import os

# Set authentication through environment variables
# Use API Key setup when you are working from a local
# workstation or on platform which does not support
# resource principals.
os.environ["OCI_IAM_TYPE"] = "api_key"
os.environ["OCI_CONFIG_PROFILE"] = "default"
os.environ["OCI_CONFIG_LOCATION"] = "~/.oci"
```

更多选项见 [Oracle ADS 文档](https://accelerated-data-science.readthedocs.io/en/latest/user_guide/cli/authentication.html)。

### 安装 {#installation}

LangChain OCIModelDeployment 集成由 `langchain-oci` 软件包提供。

```bash pip
pip install -qU langchain-oci oracle-ads
```

```bash uv
uv add langchain-oci oracle-ads
```

## 实例化 {#instantiation}

可以用通用的 `ChatOCIModelDeployment` 或针对特定框架的类（如 `ChatOCIModelDeploymentVLLM`）实例化模型。

* 若需要通用的模型部署入口，请使用 `ChatOCIModelDeployment`。在实例化时通过 `model_kwargs` 传入参数，可灵活配置模型，无须依赖特定框架的细节。

```python
from langchain_oci import ChatOCIModelDeployment

# Create an instance of OCI Model Deployment Endpoint
# Replace the endpoint uri with your own
# Using generic class as entry point, you will be able
# to pass model parameters through model_kwargs during
# instantiation.
chat = ChatOCIModelDeployment(
    endpoint="https://modeldeployment.<region>.oci.customer-oci.com/<ocid>/predict",
    streaming=True,
    max_retries=1,
    model_kwargs={
        "temperature": 0.2,
        "max_tokens": 512,
    },  # other model params...
    default_headers={
        "route": "/v1/chat/completions",
        # other request headers ...
    },
)
```

* 若使用特定框架（例如 `vLLM`），并需要在构造函数中直接传递模型参数，可选用 `ChatOCIModelDeploymentVLLM` 等对应的类来简化配置。

```python
from langchain_oci import ChatOCIModelDeploymentVLLM

# Create an instance of OCI Model Deployment Endpoint
# Replace the endpoint uri with your own
# Using framework specific class as entry point, you will
# be able to pass model parameters in constructor.
chat = ChatOCIModelDeploymentVLLM(
    endpoint="https://modeldeployment.<region>.oci.customer-oci.com/<md_ocid>/predict",
)
```

## 调用 {#invocation}

```python
messages = [
    (
        "system",
        "You are a helpful assistant that translates English to French. Translate the user sentence.",
    ),
    ("human", "I love programming."),
]

ai_msg = chat.invoke(messages)
ai_msg
```

```text
AIMessage(content="J'adore programmer.", response_metadata={'token_usage': {'prompt_tokens': 44, 'total_tokens': 52, 'completion_tokens': 8}, 'model_name': 'odsc-llm', 'system_fingerprint': '', 'finish_reason': 'stop'}, id='run-ca145168-efa9-414c-9dd1-21d10766fdd3-0')
```

```python
print(ai_msg.content)
```

```text
J'adore programmer.
```

## 串联调用 {#chaining}

```python
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            "You are a helpful assistant that translates {input_language} to {output_language}.",
        ),
        ("human", "{input}"),
    ]
)

chain = prompt | chat
chain.invoke(
    {
        "input_language": "English",
        "output_language": "German",
        "input": "I love programming.",
    }
)
```

```text
AIMessage(content='Ich liebe Programmierung.', response_metadata={'token_usage': {'prompt_tokens': 38, 'total_tokens': 48, 'completion_tokens': 10}, 'model_name': 'odsc-llm', 'system_fingerprint': '', 'finish_reason': 'stop'}, id='run-5dd936b0-b97e-490e-9869-2ad3dd524234-0')
```

## 异步调用 {#asynchronous-calls}

```python
from langchain_oci import ChatOCIModelDeployment

system = "You are a helpful translator that translates {input_language} to {output_language}."
human = "{text}"
prompt = ChatPromptTemplate.from_messages([("system", system), ("human", human)])

chat = ChatOCIModelDeployment(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/<ocid>/predict"
)
chain = prompt | chat

await chain.ainvoke(
    {
        "input_language": "English",
        "output_language": "Chinese",
        "text": "I love programming",
    }
)
```

```text
AIMessage(content='我喜欢编程', response_metadata={'token_usage': {'prompt_tokens': 37, 'total_tokens': 50, 'completion_tokens': 13}, 'model_name': 'odsc-llm', 'system_fingerprint': '', 'finish_reason': 'stop'}, id='run-a2dc9393-f269-41a4-b908-b1d8a92cf827-0')
```

## 流式调用 {#streaming-calls}

```python
import sys

from langchain_oci import ChatOCIModelDeployment
from langchain_core.prompts import ChatPromptTemplate

prompt = ChatPromptTemplate.from_messages(
    [("human", "List out the 5 states in the United State.")]
)

chat = ChatOCIModelDeployment(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/<ocid>/predict"
)

chain = prompt | chat

for chunk in chain.stream({}):
    sys.stdout.write(chunk.content)
    sys.stdout.flush()
```

```text
1. California
2. Texas
3. Florida
4. New York
5. Illinois
```

## 结构化输出 {#structured-output}

```python
from langchain_oci import ChatOCIModelDeployment
from pydantic import BaseModel


class Joke(BaseModel):
    """A setup to a joke and the punchline."""

    setup: str
    punchline: str


chat = ChatOCIModelDeployment(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/<ocid>/predict",
)
structured_llm = chat.with_structured_output(Joke, method="json_mode")
output = structured_llm.invoke(
    "Tell me a joke about cats, respond in JSON with `setup` and `punchline` keys"
)

output.dict()
```

```text
{'setup': 'Why did the cat get stuck in the tree?',
 'punchline': 'Because it was chasing its tail!'}
```

## API 参考 {#api-reference}

每个类的完整功能及配置见 [langchain-oci 软件包文档](https://github.com/oracle/langchain-oracle/tree/main/libs/oci)：

* `ChatOCIModelDeployment`
* `ChatOCIModelDeploymentVLLM`
* `ChatOCIModelDeploymentTGI`
