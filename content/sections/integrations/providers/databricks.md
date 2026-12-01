---
title: "Databricks integrations"
titleZh: "Databricks 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/databricks"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Databricks。"
---

# Databricks 集成

> [Databricks](https://www.databricks.com/) 提供一个数据和 AI 平台，通常称为 Databricks Lakehouse，可用于分析、机器学习和生成式 AI 工作负载。

Databricks 通过多种方式接入 LangChain 生态系统：

1. 🚀 **模型服务**：通过高可用、低延迟的推理端点，访问 [Databricks Model Serving](https://www.databricks.com/product/model-serving) 上的先进大语言模型，例如 DBRX、Llama3、Mixtral 或你自己微调的模型。LangChain 提供大语言模型（`Databricks`）、对话模型（`ChatDatabricks`）和嵌入模型（`DatabricksEmbeddings`）实现，简化了这些托管模型与 LangChain 应用的集成。
2. 📃 **向量搜索**：[Databricks Vector Search](https://www.databricks.com/product/machine-learning/vector-search) 是集成到 Databricks 平台中的无服务器向量数据库。用 `DatabricksVectorSearch` 类将 LangChain 连接到 Databricks 账号中的向量搜索索引。
3. 📊 **MLflow**：[MLflow](https://mlflow.org/) 是一个覆盖机器学习完整生命周期的开源平台，支持实验管理、评估、追踪、部署等功能。[MLflow 与 LangChain 的集成](/oss/integrations/providers/mlflow_tracking)可简化复合机器学习系统的开发和运维。
4. 🌐 **SQL 数据库**：[Databricks SQL](https://www.databricks.com/product/databricks-sql) 与 LangChain 的 `SQLDatabase` 集成，提供对自动优化的高性能数据仓库的访问。
5. 💡 **开放模型**：Databricks 开放了 [DBRX](https://www.databricks.com/blog/introducing-dbrx-new-state-art-open-llm) 等模型，可从 [Hugging Face Hub](https://huggingface.co/databricks/dbrx-instruct) 获取。通过 LangChain 与 `transformers` 库的集成，可直接使用这些模型。
6. 🧪 **沙箱**：通过 `DatabricksSandbox` 后端，在隔离的 Databricks 沙箱中运行 [Deep Agents](https://github.com/langchain-ai/deepagents) 的命令行和文件系统工具。

## 安装 {#installation}

Databricks 的第一方集成现可通过 databricks-langchain 合作伙伴软件包获取。

```bash pip
pip install databricks-langchain
```

```bash uv
uv add databricks-langchain
```

旧版 langchain-databricks 合作伙伴软件包仍可使用，但即将弃用。

## 对话模型 {#chat-model}

`ChatDatabricks` 是访问 Databricks 托管对话端点的类，包括 Llama3、Mixtral 和 DBRX 等先进模型，也支持你自己微调的模型。

```
from databricks_langchain import ChatDatabricks

chat_model = ChatDatabricks(endpoint="databricks-meta-llama-3-70b-instruct")
```

有关如何在 LangChain 应用中使用此集成的更多说明，请参阅[使用示例](/oss/integrations/chat/databricks)。

## 嵌入模型 {#embeddings}

`DatabricksEmbeddings` 是访问 Databricks 托管文本嵌入端点的类，包括 BGE 等先进模型，也支持你自己微调的模型。

```
from databricks_langchain import DatabricksEmbeddings

embeddings = DatabricksEmbeddings(endpoint="databricks-bge-large-en")
```

有关如何在 LangChain 应用中使用此集成的更多说明，请参阅[使用示例](/oss/integrations/embeddings/databricks)。

## 向量搜索 {#vector-search}

Databricks Vector Search 是无服务器相似度搜索引擎，可将数据的向量表示及元数据存入向量数据库。可以基于 [Unity Catalog](https://www.databricks.com/product/unity-catalog) 管理的 [Delta](https://docs.databricks.com/en/introduction/delta-comparison.html) 表创建自动更新的向量搜索索引，并通过简单的 API 查询最相似的向量。

```
from databricks_langchain import DatabricksVectorSearch

dvs = DatabricksVectorSearch(
    endpoint="<YOUT_ENDPOINT_NAME>",
    index_name="<YOUR_INDEX_NAME>",
    index,
    text_column="text",
    embedding=embeddings,
    columns=["source"]
)
docs = dvs.similarity_search("What is vector search?)
```

有关配置向量索引及接入 LangChain 的步骤，请参阅[使用示例](/oss/integrations/vectorstores/databricks_vector_search)。

## MLflow 集成 {#mlflow-integration}

MLflow 的 LangChain 集成提供以下功能：

- **实验追踪：** 追踪并存储 LangChain 实验中的模型、产物和追踪记录。
- **依赖管理：** 自动记录依赖库，确保开发、预发布和生产环境的一致性。
- **模型评估：** 提供评估 LangChain 应用的原生功能。
- **追踪：** 直观展示数据在 LangChain 应用中的流向。

请参阅 [MLflow 的 LangChain 集成](/oss/integrations/providers/mlflow_tracking)，通过完整的代码示例和指南了解全部功能。

## SQLDatabase {#sqldatabase}

要连接 Databricks SQL 或查询结构化数据，请参阅 [Databricks 结构化检索工具文档](https://docs.databricks.com/en/generative-ai/agent-framework/structured-retrieval-tools.html#table-query-tool)。要使用按该文档创建的 SQL UDF 来构建智能体，请参阅 [Databricks UC 集成](https://docs.unitycatalog.io/ai/integrations/langchain/)。

## 开放模型 {#open-models}

要直接使用 Databricks 托管在 Hugging Face 上的开放模型，可通过 LangChain 的 [Hugging Face 集成](/oss/integrations/providers/huggingface)接入。

```
from langchain_huggingface import HuggingFaceEndpoint

llm = HuggingFaceEndpoint(
    repo_id="databricks/dbrx-instruct",
    task="text-generation",
    max_new_tokens=512,
    do_sample=False,
    repetition_penalty=1.03,
)
llm.invoke("What is DBRX model?")
```

## 沙箱 {#sandbox}

`DatabricksSandbox` 在隔离的 Databricks 沙箱中运行 [Deep Agents](https://github.com/langchain-ai/deepagents) 的命令行及文件系统工具。先安装 `deepagents` 可选依赖项，然后将运行中的沙箱封装为 Deep Agents 后端。

```bash pip
pip install 'databricks-langchain[deepagents]>=0.22.0'
```

```bash uv
uv add 'databricks-langchain[deepagents]>=0.22.0'
```

```
from databricks.sdk import WorkspaceClient

from databricks_langchain import DatabricksSandbox

client = WorkspaceClient()
backend = DatabricksSandbox(client, "sandboxes/my-sandbox")
result = backend.execute("echo hello")
print(result.output)
```

有关如何预配沙箱、在 Deep Agents 中使用以及管理生命周期，请参阅[使用示例](/oss/integrations/sandboxes/databricks)。
