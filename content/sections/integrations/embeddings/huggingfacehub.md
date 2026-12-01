---
title: "Hugging Face integration"
titleZh: "Hugging Face 嵌入集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/huggingfacehub"
status: "translated"
descriptionZh: "通过 LangChain Python 使用 Hugging Face 上的嵌入模型。"
sidebarTitle: "HuggingFaceEmbeddings"
integration:
  name: Hugging Face
  pypi: langchain-huggingface
---

# Hugging Face 嵌入集成

LangChain 提供三种使用 Hugging Face 嵌入模型的方式：

- **本地推理**：使用 `HuggingFaceEmbeddings` 下载模型，并通过 [Sentence Transformers](https://sbert.net) 在当前进程内运行。
- **推理提供商与专用推理端点**：使用 `HuggingFaceEndpointEmbeddings`，通过 Hugging Face 使用无服务器推理或专用托管推理。
- **自行托管大规模推理**：使用 Hugging Face 面向生产环境的推理服务器 [Text Embeddings Inference（TEI）](/oss/integrations/embeddings/text_embeddings_inference)，再让 `langchain-openai` 的 `OpenAIEmbeddings` 连接 TEI 的 OpenAI 兼容 API。

本地推理和托管推理使用 `langchain-huggingface`，自行托管的 TEI 则使用 `langchain-openai`。三种方式都提供相同的 `Embeddings` 接口，因此可以从本地开始，之后切换到托管服务或自行部署，不必修改应用的其他部分。

## 配置 {#setup}

```shell
pip install -qU langchain-huggingface
```

## 本地生成嵌入 {#local-embeddings}

通过 `sentence-transformers` 在本地生成嵌入。第一次运行时会下载模型权重。

```python
from langchain_huggingface import HuggingFaceEmbeddings

embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-mpnet-base-v2",
    encode_kwargs={"normalize_embeddings": True},
)

query_result = embeddings.embed_query("This is a test document.")
doc_result = embeddings.embed_documents(["This is a test document."])
```

关于模型选择、GPU 配置以及查询和文档提示词，请参阅 [Sentence Transformers 指南](/oss/integrations/embeddings/sentence_transformers)。

## Hugging Face Inference Endpoints 和 Inference Providers {#hugging-face-inference-endpoints-and-providers}

如果不想在本地下载模型，可通过 [Hugging Face Inference Providers](https://huggingface.co/docs/inference-providers) 或专用 [Inference Endpoint](https://huggingface.co/inference-endpoints/dedicated) 访问嵌入模型。两者均通过 Hugging Face 可扩展的无服务器基础设施提供开源嵌入模型。

先在 [Hugging Face 账号设置](https://huggingface.co/settings/tokens)中获取令牌：

```python
import os
from getpass import getpass

os.environ["HUGGINGFACEHUB_API_TOKEN"] = getpass()
```

然后使用 `HuggingFaceEndpointEmbeddings`：

```python
from langchain_huggingface import HuggingFaceEndpointEmbeddings

embeddings = HuggingFaceEndpointEmbeddings(
    model="sentence-transformers/all-mpnet-base-v2"
)

query_result = embeddings.embed_query("This is a test document.")
```

要指定推理提供商（例如 `hf-inference`、`sambanova` 或 `together`），请传入 `provider=`：

```python
embeddings = HuggingFaceEndpointEmbeddings(
    model="BAAI/bge-m3",
    provider="hf-inference",
)
```

完整的提供商和模型清单见 [Inference Providers 文档](https://huggingface.co/docs/inference-providers)。

## 使用 Text Embeddings Inference 自行托管 {#self-hosted-with-text-embeddings-inference}

如果要在自己的基础设施上为 Sentence Transformers 模型提供生产规模的推理服务，请使用 [Text Embeddings Inference（TEI）](https://github.com/huggingface/text-embeddings-inference)。TEI 支持批处理、GPU 加速，并提供与 OpenAI 兼容的 API。操作示例见 [TEI 集成指南](/oss/integrations/embeddings/text_embeddings_inference)。
