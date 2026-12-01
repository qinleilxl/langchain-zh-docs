---
title: "Text embeddings inference integration"
titleZh: "Text Embeddings Inference 集成"
source: "https://docs.langchain.com/oss/python/integrations/embeddings/text_embeddings_inference"
status: "translated"
descriptionZh: "通过 LangChain Python 使用 Text Embeddings Inference 托管的嵌入模型。"
integration:
  name: Text embeddings inference
  pypi: langchain-huggingface
---

# Text Embeddings Inference 集成

> [Hugging Face Text Embeddings Inference（TEI）](https://huggingface.co/docs/text-embeddings-inference/index) 是用于部署和运行开源文本嵌入及序列分类模型的工具包。`TEI` 支持对 `FlagEmbedding`、`Ember`、`GTE` 和 `E5` 等流行模型进行高性能的特征提取。

TEI 提供与 OpenAI 兼容的 `/v1/embeddings` 端点，因此可以用 `langchain-openai` 包中的 `OpenAIEmbeddings` 从 LangChain 调用 TEI 部署。

> [!NOTE]
> 本指南的旧版使用 `HuggingFaceEndpointEmbeddings(model="http://localhost:8080")`。`langchain-huggingface` 已不再接受 URL 作为 `model` 的值，此时会报错：`` `model` must be a HuggingFace repo ID, not a URL. ``。请按下文示例改用 `OpenAIEmbeddings` 连接 TEI 服务器。

## 配置 {#setup}

安装 `langchain-openai`：

```shell
pip install -qU langchain-openai
```

## 使用 TEI 部署模型 {#deploy-a-model-with-tei}

使用 TEI 提供嵌入模型服务。例如，可以在 Docker 中按以下方式运行 `sentence-transformers/all-MiniLM-L6-v2`：

```bash
model=sentence-transformers/all-MiniLM-L6-v2
volume=$PWD/data  # share a volume with the Docker container to avoid downloading weights every run

docker run --gpus all -p 8080:80 -v $volume:/data --pull always ghcr.io/huggingface/text-embeddings-inference:cuda-1.9 --model-id $model
```

如果硬件只有 CPU，请使用 `cpu-1.9` 镜像并去掉 `--gpus all` 参数。Docker 用法会随底层硬件而异。例如，要在 Intel Gaudi 或 Gaudi2 硬件上运行模型，请在 [tei-gaudi 仓库](https://github.com/huggingface/tei-gaudi)中查找相应的 `docker run` 命令。

## 嵌入文本 {#embed-text}

实例化 `OpenAIEmbeddings` 并将其连接到 TEI 服务器：

```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(
    model="sentence-transformers/all-MiniLM-L6-v2",
    base_url="http://localhost:8080/v1",
    api_key="unused",  # TEI does not require authentication by default
    check_embedding_ctx_length=False,  # send raw text; TEI tokenizes server-side
)
```

> [!NOTE]
> 请设置 `check_embedding_ctx_length=False`。否则，`OpenAIEmbeddings` 会用 `tiktoken` 对输入分词并发送 token ID，而 TEI 不接受这种输入。将该选项设为 `False` 后，就会直接发送原始文本。如果启动 TEI 时配置了 API 密钥，请将同一个密钥传给 `api_key`。

接下来生成文本嵌入：

```python
text = "What is deep learning?"

query_result = embeddings.embed_query(text)
query_result[:3]
```

```text
[-0.077851, -0.033281, 0.019743]
```

```python
doc_result = embeddings.embed_documents([text])
doc_result[0][:3]
```

```text
[-0.077851, -0.033281, 0.019743]
```
