---
title: "Hugging Face integrations"
titleZh: "Hugging Face 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/huggingface"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Hugging Face。"
---

# Hugging Face 集成

本页介绍 LangChain 与 [Hugging Face Hub](https://huggingface.co/) 及其相关库的全部集成，包括 [transformers](https://huggingface.co/docs/transformers/index)、[sentence transformers](https://sbert.net/) 和 [datasets](https://huggingface.co/docs/datasets/index)。



## 对话模型 {#chat-models}

### ChatHuggingFace {#chathuggingface}

既可以使用 `Hugging Face` 的 LLM 类，也可以直接使用 `ChatHuggingFace` 类。

见[使用示例](/oss/integrations/chat/huggingface)。

```python
from langchain_huggingface import ChatHuggingFace
```

## 大语言模型（LLM） {#llms}

### HuggingFaceEndpoint {#huggingfaceendpoint}

使用 `HuggingFaceEndpoint` 类，可以通过无服务器的 [Inference Providers](https://huggingface.co/docs/inference-providers) 或专用的 [Inference Endpoints](https://huggingface.co/inference-endpoints/dedicated) 运行开源模型。

见[使用示例](/oss/integrations/llms/huggingface_endpoint)。

```python
from langchain_huggingface import HuggingFaceEndpoint
```

### HuggingFacePipeline {#huggingfacepipeline}

使用 `HuggingFacePipeline` 类，可以在本地运行开源模型。

见[使用示例](/oss/integrations/llms/huggingface_pipelines)。

```python
from langchain_huggingface import HuggingFacePipeline
```

## 嵌入模型 {#embedding-models}

### HuggingFaceEmbeddings {#huggingfaceembeddings}

使用 `HuggingFaceEmbeddings` 类，可以在本地运行开源嵌入模型。

见[使用示例](/oss/integrations/embeddings/huggingfacehub)。

```python
from langchain_huggingface import HuggingFaceEmbeddings
```

### HuggingFaceEndpointEmbeddings {#huggingfaceendpointembeddings}

使用 `HuggingFaceEndpointEmbeddings` 类，可以通过专用的 [Inference Endpoint](https://huggingface.co/inference-endpoints/dedicated) 运行开源嵌入模型。

见[使用示例](/oss/integrations/embeddings/huggingfacehub)。

```python
from langchain_huggingface import HuggingFaceEndpointEmbeddings
```

### 文本嵌入推理(TEI) {#text-embeddings-inference-tei}

为方便在生产环境中自行托管 Sentence Transformers 模型，Hugging Face 发布了 [Text Embeddings Inference](https://github.com/huggingface/text-embeddings-inference)，这是一个支持批处理和 GPU 的专用推理服务器。TEI 提供 OpenAI 兼容 API，因此可以通过 `OpenAIEmbeddings` 把 LangChain 连接到 TEI 部署。参阅专门的 [TEI 集成指南](/oss/integrations/embeddings/text_embeddings_inference)。

### BGE 嵌入模型 {#bge-embedding-models}

>[Hugging Face 上的 BGE 模型](https://huggingface.co/BAAI)是[北京智源人工智能研究院（BAAI）](https://en.wikipedia.org/wiki/Beijing_Academy_of_Artificial_Intelligence)发布的一组表现出色的开源嵌入模型。

BGE 基于 Sentence Transformers，因此请使用 `HuggingFaceEmbeddings`，并指定 `encode_kwargs={"normalize_embeddings": True}`。参阅[使用示例](/oss/integrations/embeddings/bge_huggingface)。
