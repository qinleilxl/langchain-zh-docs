---
title: "BedrockEmbeddings integration"
titleZh: "BedrockEmbeddings 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/bedrock"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 BedrockEmbeddings 嵌入模型。"
integration:
  name: BedrockEmbeddings
  pypi: langchain-aws
---

# BedrockEmbeddings 集成

> [Amazon Bedrock](https://aws.amazon.com/bedrock/) 是一项全托管服务，
> 提供来自 `AI21 Labs`、`Anthropic`、`Cohere`、
> `Meta`、`Stability AI` 和 `Amazon` 等领先企业的高性能基础模型（FM），可通过单一 API 访问，
> 还提供构建生成式 AI 应用所需的安全、隐私和负责任 AI 功能。使用 `Amazon Bedrock`，
> 可以轻松为使用场景试用和评估主流基础模型，并用自己的数据对模型进行私有定制，
> 例如通过微调和检索增强生成（`Retrieval Augmented Generation`，`RAG`）。
> 还可以构建利用企业系统和数据源执行任务的智能体。`Amazon Bedrock` 是
> 无服务器服务，因此无需管理基础设施，便可使用熟悉的 AWS 服务
> 将生成式 AI 功能安全地集成并部署到应用中。

```python
pip install -qU  boto3
```

```python
from langchain_aws import BedrockEmbeddings

embeddings = BedrockEmbeddings(
    credentials_profile_name="bedrock-admin", region_name="us-east-1"
)
```

```python
embeddings.embed_query("This is a content of the document")
```

```python
embeddings.embed_documents(
    ["This is a content of the document", "This is another document"]
)
```

```python
# async embed query
await embeddings.aembed_query("This is a content of the document")
```

```python
# async embed documents
await embeddings.aembed_documents(
    ["This is a content of the document", "This is another document"]
)
```
