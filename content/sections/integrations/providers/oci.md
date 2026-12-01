---
title: "OCI Generative AI Integration for LangChain"
titleZh: "OCI 生成式 AI 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/oci"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 OCI 生成式 AI。"
---

# OCI 生成式 AI 集成

本页介绍 LangChain 与 [Oracle Cloud Infrastructure（OCI）](https://www.oracle.com/cloud/) 的所有集成。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-oci oci
```

```bash uv
uv add langchain-oci oci
```

## 身份验证 {#authentication}

> [!NOTE]
>
> 初始化 [ChatOCIGenAI](#chatocigenai) 会占用较多资源。为获得更好的性能，建议将此客户端用作单例，在整个应用中复用同一实例。


OCI 服务支持四种身份验证方式。它们都遵循 [OCI SDK 标准身份验证方式](https://docs.oracle.com/en-us/iaas/Content/API/Concepts/sdk_authentication_methods.htm)。

### API 密钥（默认方式） {#api-key-default}

使用 `~/.oci/config` 中的凭据：

```python
from langchain_oci import ChatOCIGenAI

llm = ChatOCIGenAI(
    model_id="meta.llama-3.3-70b-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..xxx",
    auth_type="API_KEY",        # Default
    auth_profile="DEFAULT",      # Profile name in ~/.oci/config
)
```

### 安全令牌 {#security-token}

用于基于会话的身份验证：

```bash
oci session authenticate --profile-name MY_PROFILE
```

```python
llm = ChatOCIGenAI(
    model_id="meta.llama-3.3-70b-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
    auth_type="SECURITY_TOKEN",
    auth_profile="MY_PROFILE",
)
```

### 实例主体 {#instance-principal}

适用于在 OCI 计算实例上运行的应用：

```python
llm = ChatOCIGenAI(
    model_id="meta.llama-3.3-70b-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
    auth_type="INSTANCE_PRINCIPAL",
)
```

### 资源主体 {#resource-principal}

适用于 OCI Functions 及其他资源：

```python
llm = ChatOCIGenAI(
    model_id="meta.llama-3.3-70b-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
    auth_type="RESOURCE_PRINCIPAL",
)
```

---

## OCI 生成式 AI {#oci-generative-ai}

> Oracle Cloud Infrastructure（OCI）的[生成式 AI](https://docs.oracle.com/en-us/iaas/Content/generative-ai/home.htm) 是全托管服务。它通过同一个 API 提供一系列先进且可定制的大语言模型（LLM），覆盖多种使用场景。
> 借助 OCI 生成式 AI 服务，你可以使用开箱即用的预训练模型，也可以用自己的数据微调自定义模型，并在专用 AI 集群上托管。

### 对话模型 {#chat-models}

#### ChatOCIGenAI {#chatocigenai}

OCI 生成式 AI 服务的主要对话模型，全面支持 LangChain 功能。

请参阅[使用示例](/oss/integrations/chat/oci_generative_ai)。

```python
from langchain_oci import ChatOCIGenAI

llm = ChatOCIGenAI(
    model_id="meta.llama-3.3-70b-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..xxx",
)
```

**支持的功能：**
- ✅ 工具调用（包括 Llama 4 及更高版本的并行工具调用）
- ✅ 结构化输出（Pydantic、JSON 模式）
- ✅ 视觉与多模态（13 个以上的模型支持图像）
- ✅ 流式输出（同步及异步）
- ✅ 异步操作（ainvoke、astream、abatch）
- ✅ 处理 PDF、视频和音频（Gemini 模型）

#### ChatOCIOpenAI {#chatociopenai}

OCI 商用 OpenAI 模型兼容 OpenAI Responses API。

```python
from langchain_oci import ChatOCIOpenAI

llm = ChatOCIOpenAI(
    model="openai.gpt-6.1-sol",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
)
```

**功能：**
- 与 OpenAI 兼容的接口
- 支持使用对话存储持久保存记忆
- 可以访问 GPT-4、GPT-5、o1 和 o3 模型（受可用性限制）

### 嵌入模型 {#embedding-models}

#### OCIGenAIEmbeddings {#ocigenaiembeddings}

文本和图像嵌入模型。

请参阅[使用示例](/oss/integrations/embeddings/oci_generative_ai)。

```python
from langchain_oci import OCIGenAIEmbeddings

# Text embeddings
embeddings = OCIGenAIEmbeddings(
    model_id="cohere.embed-english-v3.0",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..xxx",
)

# Image embeddings (with multimodal models)
vector = embeddings.embed_image("./architecture_diagram.png")
```

**可用模型：**
- `cohere.embed-english-v3.0`（1,024 维）
- `cohere.embed-multilingual-v3.0`（1,024 维）
- `cohere.embed-v4.0`（文本和图像，256 到 1,536 维）

### 视觉与多模态 {#vision--multimodal}

支持视觉的模型有 13 个以上，涵盖 Meta Llama、Google Gemini、xAI Grok 和 Cohere：

```python
from langchain.messages import HumanMessage
from langchain_oci import ChatOCIGenAI, load_image

llm = ChatOCIGenAI(
    model_id="meta.llama-3.2-90b-vision-instruct",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..xxx",
)

message = HumanMessage(content=[
    {"type": "text", "text": "Identify all microservices, data flows, and external dependencies."},
    load_image("./architecture_diagram.png"),
])
response = llm.invoke([message])
```

**Gemini 多模态**（PDF、视频和音频）：

```python
import base64
from langchain.messages import HumanMessage
from langchain_oci import ChatOCIGenAI

llm = ChatOCIGenAI(
    model_id="google.gemini-4-hydrogen",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    compartment_id="ocid1.compartment.oc1..your-compartment-id",
)

# PDF processing - Extract structured data from contracts
with open("vendor_contract.pdf", "rb") as f:
    pdf_data = base64.b64encode(f.read()).decode()

message = HumanMessage(content=[
    {"type": "text", "text": "Extract: parties, effective date, payment terms. Return as JSON."},
    {"type": "document_url", "document_url": {"url": f"data:application/pdf;base64,{pdf_data}"}}
])
response = llm.invoke([message])
```

### AI 智能体 {#ai-agents}

将 OCI 模型与 LangGraph 搭配，创建 ReAct 智能体：

```python
from langchain.tools import tool
from langchain_oci import create_oci_agent

@tool
def query_infrastructure(resource_type: str, region: str) -> dict:
    """Query OCI infrastructure status and health metrics.

    Args:
        resource_type: Type of resource (compute, database, network)
        region: OCI region to query
    """
    # Example: Call OCI monitoring API
    return {
        "status": "healthy",
        "active_instances": 12,
        "cpu_utilization": "45%",
        "alerts": []
    }

agent = create_oci_agent(
    model_id="meta.llama-4-scout-17b-16e-instruct",
    tools=[query_infrastructure],
    compartment_id="ocid1.compartment.oc1..xxx",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    system_prompt="You are an infrastructure monitoring assistant.",
)

from langchain.messages import HumanMessage
result = agent.invoke({
    "messages": [HumanMessage(content="Check compute resource health in us-ashburn-1")]
})
```

### 覆盖的提供商 {#provider-coverage}

| 提供商 | 模型示例 | 主要功能 |
|----------|----------------|--------------|
| **Meta** | Llama 3.2、3.3、4（Scout、Maverick） | 视觉、并行工具调用 |
| **Google** | Gemini 2.0/2.5 Flash、Flash Lite、Pro | 处理 PDF、视频、音频 |
| **xAI** | Grok 3、4（Fast、Mini） | 视觉、推理模式 |
| **Cohere** | Command R+、Command A | RAG 优化、V2 视觉 |
| **OpenAI** | GPT-5.5、GPT-5、o1、o3 | 推理（通过 ChatOCIOpenAI） |

> **注意：** 模型的可用性因区域而异。最新模型目录见 [OCI 生成式 AI 文档](https://docs.oracle.com/en-us/iaas/Content/generative-ai/pretrained-models.htm)。

---

## OCI Data Science 模型部署 {#oci-data-science-model-deployments}

> [OCI Data Science](https://docs.oracle.com/en-us/iaas/data-science/using/home.htm) 是为数据科学团队提供的全托管无服务器平台。可以通过 [OCI Data Science 模型部署服务](https://docs.oracle.com/en-us/iaas/data-science/using/model-dep-about.htm)将自定义模型部署为端点。

### ChatOCIModelDeployment {#chatocimodeldeployment}

面向 OCI Data Science 模型部署的对话模型。

请参阅 [ChatOCIModelDeployment 集成指南](/oss/integrations/chat/oci_data_science)。

```python
from langchain_oci import ChatOCIModelDeployment

llm = ChatOCIModelDeployment(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/ocid1.datasciencemodeldeployment.oc1.iad.xxx/predict",
    model="odsc-llm",
)
```

### ChatOCIModelDeploymentVLLM {#chatocimodeldeploymentvllm}

为基于 vLLM 的部署优化，支持流式输出：

```python
from langchain_oci import ChatOCIModelDeploymentVLLM

llm = ChatOCIModelDeploymentVLLM(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/ocid1.datasciencemodeldeployment.oc1.iad.xxx/predict",
    model="meta-llama/Llama-2-7b-chat-hf",
    streaming=True,
)
```

### ChatOCIModelDeploymentTGI {#chatocimodeldeploymenttgi}

适用于 Text Generation Inference（TGI）部署：

```python
from langchain_oci import ChatOCIModelDeploymentTGI

llm = ChatOCIModelDeploymentTGI(
    endpoint="https://modeldeployment.us-ashburn-1.oci.customer-oci.com/ocid1.datasciencemodeldeployment.oc1.iad.xxx/predict",
)
```

## Deep Agents {#deep-agents}

`langchain-oci` 还提供工厂函数 `create_deepagents_agent`。它将 OCI Generative AI（也可以传入你自己的聊天模型）与基于 Oracle Autonomous Database 和 OpenSearch 的检索工具接起来，还可以选用 Deep Agents 运行框架，使用规划、虚拟文件系统、子智能体、技能、记忆和人工介入功能。

```bash
pip install -U "langchain-oci[deepagents]"
```

```python
from langchain.messages import HumanMessage
from langchain_oci import create_deepagents_agent
from langchain_oci.datastores import ADB

agent = create_deepagents_agent(
    datastores={
        "research": ADB(
            dsn="mydb_low",
            user="ADMIN",
            password="***",
            wallet_location="~/wallets/mydb",
            datastore_description="medical research papers, clinical trials",
        ),
    },
    model_id="google.gemini-2.5-pro",
    compartment_id="ocid1.compartment...",
    service_endpoint="https://inference.generativeai.us-chicago-1.oci.oraclecloud.com",
    auth_type="API_KEY",
)

result = agent.invoke(
    {"messages": [HumanMessage(content="Summarize the evidence on leukocytosis treatment")]}
)
print(result["messages"][-1].content)
```

完整的工厂函数参考、数据存储适配器、Oracle Database 持久化（`OracleSaver` / `OracleStore`）及运维说明，请参阅上游的 [Deep Agents 指南](https://github.com/oracle/langchain-oracle/tree/main/libs/oci/docs/deepagents)和[可运行示例](https://github.com/oracle/langchain-oracle/tree/main/samples/11-deepagents)。

## 示例 {#samples}

涵盖所有功能的完整指南，请参阅 [langchain-oci 示例](https://github.com/oracle/langchain-oracle/tree/main/samples)：

| 示例 | 难度 | 主题 |
|--------|-------|--------|
| [01：入门](https://github.com/oracle/langchain-oracle/tree/main/samples/01-getting-started) | 入门 | 身份验证、基本对话、提供商 |
| [02：视觉与多模态](https://github.com/oracle/langchain-oracle/tree/main/samples/02-vision-and-multimodal) | 入门 | 图像分析、PDF、视频、音频 |
| [03：构建 AI 智能体](https://github.com/oracle/langchain-oracle/tree/main/samples/03-building-ai-agents) | 中级 | ReAct 智能体、工具、记忆 |
| [04：进阶工具调用](https://github.com/oracle/langchain-oracle/tree/main/samples/04-tool-calling-mastery) | 中级 | 并行工具调用、工作流 |
| [05：结构化输出](https://github.com/oracle/langchain-oracle/tree/main/samples/05-structured-output) | 中级 | Pydantic 模式、JSON 模式 |
| [07：生产环境中的异步操作](https://github.com/oracle/langchain-oracle/tree/main/samples/07-async-for-production) | 高级 | ainvoke、astream、FastAPI |
| [09：深入了解提供商](https://github.com/oracle/langchain-oracle/tree/main/samples/09-provider-deep-dive) | 专题 | Meta、Gemini、Cohere 和 xAI 的特定用法 |
| [10：嵌入](https://github.com/oracle/langchain-oracle/tree/main/samples/10-embeddings) | 专题 | 文本和图像嵌入、RAG |
| [11：Deep Agents](https://github.com/oracle/langchain-oracle/tree/main/samples/11-deepagents) | 专题 | 使用 Autonomous Database 和 OpenSearch 数据存储的 Deep Agents |

---

## 其他资源 {#additional-resources}

- [API 参考](https://github.com/oracle/langchain-oracle/tree/main/libs/oci)
- [GitHub 仓库](https://github.com/oracle/langchain-oracle)
- [OCI 生成式 AI 文档](https://docs.oracle.com/en-us/iaas/Content/generative-ai/home.htm)
- [OCI Data Science 文档](https://docs.oracle.com/en-us/iaas/data-science/using/home.htm)
