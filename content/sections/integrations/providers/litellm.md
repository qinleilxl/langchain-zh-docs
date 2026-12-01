---
title: "LiteLLM integrations"
titleZh: "LiteLLM 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/litellm"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 LiteLLM。"
---

# LiteLLM 集成

> [LiteLLM](https://github.com/BerriAI/litellm) 是一个库，通过统一接口简化对 Anthropic、Azure、Hugging Face、Replicate 等多种大语言模型提供商的调用。

## 安装与配置 {#installation-and-setup}

```bash pip
pip install langchain-litellm
```

```bash uv
uv add langchain-litellm
```

## 对话模型 {#chat-models}

```python
from langchain_litellm import ChatLiteLLM
```
```python
from langchain_litellm import ChatLiteLLMRouter
```

完整用法见 [LiteLLM 对话模型指南](/oss/integrations/chat/litellm)，涵盖流式输出、工具调用、结构化输出和 Gemini Enterprise Agent Platform 的有据性功能。

## 嵌入模型 {#embeddings}

```python
from langchain_litellm import LiteLLMEmbeddings
```

```python
from langchain_litellm import LiteLLMEmbeddingsRouter
```

`LiteLLMEmbeddings` 通过统一接口使用 100 多家提供商的模型生成文本嵌入。所有配置均为显式配置，无需设置环境变量。

```python
from langchain_litellm import LiteLLMEmbeddings

embeddings = LiteLLMEmbeddings(
    model="openai/text-embedding-3-small",
    api_key="sk-...",
)

vectors = embeddings.embed_documents(["hello", "world"])
query_vector = embeddings.embed_query("hello")
```

修改 `model` 即可切换提供商，接口保持不变：

```python
# Cohere
embeddings = LiteLLMEmbeddings(
    model="cohere/embed-english-v3.0",
    api_key="...",
    document_input_type="search_document",
    query_input_type="search_query",
)

# Azure OpenAI
embeddings = LiteLLMEmbeddings(
    model="azure/my-embedding-deployment",
    api_key="...",
    api_base="https://my-resource.openai.azure.com",
    api_version="2024-02-01",
)

# Bedrock
embeddings = LiteLLMEmbeddings(
    model="bedrock/amazon.titan-embed-text-v1",
)
```

要在同一模型的多个部署间做负载均衡，可使用 `LiteLLMEmbeddingsRouter`：

```python
from litellm import Router
from langchain_litellm import LiteLLMEmbeddingsRouter

router = Router(model_list=[
    {
        "model_name": "text-embedding-3-small",
        "litellm_params": {
            "model": "openai/text-embedding-3-small",
            "api_key": "sk-key1",
        },
    },
    {
        "model_name": "text-embedding-3-small",
        "litellm_params": {
            "model": "openai/text-embedding-3-small",
            "api_key": "sk-key2",
        },
    },
])

embeddings = LiteLLMEmbeddingsRouter(router=router)
```

## 文档加载器 {#document-loaders}

```python
from langchain_litellm import LiteLLMOCRLoader
```

`LiteLLMOCRLoader` 通过 LiteLLM 代理的 OCR 端点（例如 Azure Document Intelligence）加载文档。该代理负责处理各提供商的身份验证和配置。

```python
from langchain_litellm import LiteLLMOCRLoader

loader = LiteLLMOCRLoader(
    proxy_base_url="http://localhost:4000",
    api_key="my-bearer-token",
    url_path="https://example.com/document.pdf",
    model="azure-document",
    mode="page",  # "page" = one Document per page; "single" = concatenate all pages
)
documents = loader.load()
```

也支持异步加载：

```python
documents = await loader.aload()
```

---

## API 参考 {#api-reference}

所有类和配置的详细文档见 [langchain-litellm](https://reference.langchain.com/python/langchain-litellm) API 参考。

| 类 | 说明 |
| :--- | :--- |
| [ChatLiteLLM](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm/ChatLiteLLM) | LiteLLM 的 LangChain 对话模型封装 |
| [ChatLiteLLMRouter](https://reference.langchain.com/python/langchain-litellm/chat_models/litellm_router/ChatLiteLLMRouter) | 由路由器支持的对话模型，用于负载均衡和故障转移 |
| [LiteLLMEmbeddings](https://reference.langchain.com/python/langchain-litellm/embeddings/litellm/LiteLLMEmbeddings) | 通过统一接口使用 100 多家提供商的模型生成文本嵌入 |
| [LiteLLMEmbeddingsRouter](https://reference.langchain.com/python/langchain-litellm/embeddings/litellm_router/LiteLLMEmbeddingsRouter) | 由路由器支持的嵌入模型，用于在多个部署间实现负载均衡 |
| [LiteLLMOCRLoader](https://reference.langchain.com/python/langchain-litellm/document_loaders/litellm_ocr/LiteLLMOCRLoader) | 通过 LiteLLM 代理的 OCR 端点加载文档 |
