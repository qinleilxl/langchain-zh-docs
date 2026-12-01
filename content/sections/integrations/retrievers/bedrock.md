---
title: "Bedrock (knowledge bases) integration"
titleZh: "Amazon Bedrock 知识库检索器集成"
source: "https://docs.langchain.com/oss/python/integrations/retrievers/bedrock"
status: "translated"
descriptionZh: "使用 LangChain Python 集成 Amazon Bedrock 知识库检索器。"
integration:
  name: AmazonKnowledgeBasesRetriever
  pypi: langchain-aws
  self_host: false
  cloud_offering: true
  package_md: '[`langchain-aws`](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever)'
---

# Amazon Bedrock 知识库检索器集成

本指南介绍如何开始使用 AWS 知识库[检索器](/oss/deepagents/retrieval)。

[Amazon Bedrock 知识库](https://aws.amazon.com/bedrock/knowledge-bases/)是 Amazon Web Services（AWS）的一项服务。利用私有数据定制基础模型（FM）的回答，可以快速构建 RAG 应用。

实现 `RAG` 通常需要多道工序：将数据转换成嵌入（向量），将其存入专用向量数据库，再自建数据库集成以搜索并检索与用户查询相关的文本。这些步骤繁琐且耗时。

使用 `Knowledge Bases for Amazon Bedrock` 时，只需提供数据在 `Amazon S3` 中的位置，`Knowledge Bases for Amazon Bedrock` 就会负责将数据摄取到向量数据库的整个流程。如果还没有向量数据库，Amazon Bedrock 会为你创建一个 Amazon OpenSearch Serverless 向量存储。检索时，使用 LangChain 的 Amazon Bedrock 集成，通过 Retrieve API 从知识库取回与用户查询相关的结果。

**Amazon Bedrock 也提供[托管知识库](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html)**，可自动处理嵌入、存储和检索，无需外部向量存储。请参阅下方的[托管知识库](#managed-knowledge-base)部分。

## 准备工作 {#setup}

可以通过 [AWS 控制台](https://aws.amazon.com/console/)或 [AWS SDK](https://aws.amazon.com/developer/tools/)配置知识库。实例化检索器时需要 `knowledge_base_id`。

如果希望自动追踪各次查询，可以取消下方的注释并设置 [LangSmith](/langsmith/observability) API 密钥：

```python
os.environ["LANGSMITH_API_KEY"] = getpass.getpass("Enter your LangSmith API key: ")
os.environ["LANGSMITH_TRACING"] = "true"
```

### 安装 {#installation}

此检索器由 `langchain-aws` 包提供：

```python
pip install -qU "langchain-aws>=1.6.3"
```

**SDK 要求：**托管搜索和智能体检索需要 `langchain-aws>=1.6.3`，它会安装 `boto3>=1.43.32`。

## 实例化 {#instantiation}

### 向量知识库 {#vector-knowledge-base}

传统的向量知识库（如使用 OpenSearch Serverless 或 Pinecone）：

```python
from langchain_aws.retrievers import AmazonKnowledgeBasesRetriever

retriever = AmazonKnowledgeBasesRetriever(
    knowledge_base_id="PUIJP4EQUA",
    retrieval_config={"vectorSearchConfiguration": {"numberOfResults": 4}},
)
```

### 托管知识库 {#managed-knowledge-base}

使用[托管知识库](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html)（推荐，无需向量存储）：

```python
from langchain_aws.retrievers import AmazonKnowledgeBasesRetriever

retriever = AmazonKnowledgeBasesRetriever(
    knowledge_base_id="YOUR_MANAGED_KB_ID",
    retrieval_config={"managedSearchConfiguration": {"numberOfResults": 4}},
)
```

托管知识库自动处理嵌入、分块、存储和检索，也支持托管重排序，以提高结果质量。

### 智能体检索 {#agentic-retrieval}

对于适合拆解并使用托管重排序的复杂查询，请使用独立的辅助函数 `agentic_retrieve`：

```python
from langchain_aws.retrievers import agentic_retrieve

result = agentic_retrieve(
    knowledge_base_id="YOUR_MANAGED_KB_ID",
    query="What are the differences between S3 storage classes?",
    region_name="us-west-2",
)

for doc in result["results"]:
    print(doc["content"]["text"])
```

智能体检索通过 `AgenticRetrieveStream` 智能拆解查询，并对结果进行托管重排序。此功能要求 `langchain-aws>=1.6.3`，且仅适用于托管知识库。

## 使用方法 {#usage}

```python
query = "What did the president say about Ketanji Brown?"

retriever.invoke(query)
```

## 在链中使用 {#use-within-a-chain}

```python
from langchain_aws import ChatBedrock
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnablePassthrough
from langchain_core.output_parsers import StrOutputParser

llm = ChatBedrock(model_id="anthropic.claude-sonnet-4-20250514-v1:0")

prompt = ChatPromptTemplate.from_template(
    "Answer the question based on the context:\n\nContext: {context}\n\nQuestion: {question}"
)

chain = (
    {"context": retriever, "question": RunnablePassthrough()}
    | prompt
    | llm
    | StrOutputParser()
)

chain.invoke("What are the key features?")
```

## 所需的 IAM 权限 {#required-iam-permissions}

```json
{
  "Effect": "Allow",
  "Action": [
    "bedrock:Retrieve",
    "bedrock:AgenticRetrieveStream"
  ],
  "Resource": "arn:aws:bedrock:<region>:<account-id>:knowledge-base/<kb-id>"
}
```

## 相关资源 {#resources}

- [构建托管知识库](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-build-managed.html)
- [Retrieve API](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-retrieve.html)
- [智能体检索](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-test-agentic-retrieve.html)

---

## API 参考 {#api-reference}

有关 `AmazonKnowledgeBasesRetriever` 所有功能和配置的详细说明，请参阅 [API 参考](https://reference.langchain.com/python/langchain-aws/retrievers/bedrock/AmazonKnowledgeBasesRetriever)。
