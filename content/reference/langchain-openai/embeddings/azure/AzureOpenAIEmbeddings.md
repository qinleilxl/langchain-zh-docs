---
source: https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings
title: AzureOpenAIEmbeddings
kind: class
descriptionZh: Azure OpenAI 向量嵌入模型接口。
status: translated
qualifiedName: langchain_openai.embeddings.azure.AzureOpenAIEmbeddings
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L15
licenseSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE
---

Azure OpenAI 向量嵌入模型集成。


## 签名 {#signature}



```python
AzureOpenAIEmbeddings()
```


## 说明和示例 {#description}


**配置：**

要使用 Azure OpenAI 嵌入模型，需要创建 Azure 账户、获取 API 密钥，并安装 `langchain-openai` 集成包。

首先部署 Azure OpenAI 实例。可以按照[此指南](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/create-resource?pivots=web-portal)在 Azure 门户部署所需版本。

实例运行后，请确认实例名称和密钥。密钥可在 Azure 门户中相应实例的“密钥和终结点”部分找到。


```bash
pip install -U langchain_openai

# Set up your environment variables (or pass them directly to the model)
export AZURE_OPENAI_API_KEY="your-api-key"
export AZURE_OPENAI_ENDPOINT="https://<your-endpoint>.openai.azure.com/"
export AZURE_OPENAI_API_VERSION="2024-02-01"
```

**主要初始化参数：生成**
- `model`：要使用的 `AzureOpenAI` 模型名称。
- `dimensions`：嵌入向量的维数，只有底层模型支持时才能指定。

支持的全部初始化参数及说明见参数部分。

**创建实例：**


```python
from langchain_openai import AzureOpenAIEmbeddings

embeddings = AzureOpenAIEmbeddings(
    model="text-embedding-3-large"
    # dimensions: int | None = None, # Can specify dimensions with new text-embedding-3 models
    # azure_endpoint="https://<your-endpoint>.openai.azure.com/", If not provided, will read env variable AZURE_OPENAI_ENDPOINT
    # api_key=... # Can provide an API key directly. If missing read env variable AZURE_OPENAI_API_KEY
    # openai_api_version=..., # If not provided, will read env variable AZURE_OPENAI_API_VERSION
)
```

**生成单段文本的嵌入：**


```python
input_text = "The meaning of life is 42"
vector = embed.embed_query(input_text)
print(vector[:3])
```

```python
[-0.024603435769677162, -0.007543657906353474, 0.0039630369283258915]
```

**生成多段文本的嵌入：**


```python
input_texts = ["Document 1...", "Document 2..."]
vectors = embed.embed_documents(input_texts)
print(len(vectors))
# The first 3 coordinates for the first vector
print(vectors[0][:3])
```

```python
2
[-0.024603435769677162, -0.007543657906353474, 0.0039630369283258915]
```

**异步调用：**


```python
vector = await embed.aembed_query(input_text)
print(vector[:3])

# multiple:
# await embed.aembed_documents(input_texts)
```

```python
[-0.009100092574954033, 0.005071679595857859, -0.0029193938244134188]
```


## 继承 {#extends}


- `OpenAIEmbeddings`


## 属性 {#properties}


- <span id="member-azure_endpoint-0"></span>[`azure_endpoint: str | NoneYour Azure endpoint, including the resource. Automatically inferred from env var AZURE_OPENAI_ENDPOINT if not provided. Example: https://example-resource.azure.openai.com/`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_endpoint)
- <span id="member-deployment-1"></span>[`deployment: str | NoneA model deployment. If given sets the base client URL to include /deployments/{azure_deployment}. NoteThis means you won't be able to use non-deployment endpoints.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/deployment)
- <span id="member-openai_api_key-2"></span>[`openai_api_key: SecretStr | NoneAutomatically inferred from env var AZURE_OPENAI_API_KEY if not provided.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/openai_api_key)
- <span id="member-openai_api_version-3"></span>[`openai_api_version: str | NoneAutomatically inferred from env var OPENAI_API_VERSION if not provided. Set to '2023-05-15' by default if env variable OPENAI_API_VERSION is not set.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/openai_api_version)
- <span id="member-azure_ad_token-4"></span>[`azure_ad_token: SecretStr | NoneYour Azure Active Directory token. Automatically inferred from env var AZURE_OPENAI_AD_TOKEN if not provided. For more, see this page.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_ad_token)
- <span id="member-azure_ad_token_provider-5"></span>[`azure_ad_token_provider: Callable[[], str] | NoneA function that returns an Azure Active Directory token. Will be invoked on every sync request. For async requests, will be invoked if azure_ad_async_token_provider is not provided.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_ad_token_provider)
- <span id="member-azure_ad_async_token_provider-6"></span>[`azure_ad_async_token_provider: Callable[[], Awaitable[str]] | NoneA function that returns an Azure Active Directory token. Will be invoked on every async request.`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/azure_ad_async_token_provider)
- <span id="member-openai_api_type-7"></span>[`openai_api_type: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/openai_api_type)
- <span id="member-validate_base_url-8"></span>[`validate_base_url: bool`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/validate_base_url)
- <span id="member-chunk_size-9"></span>[`chunk_size: intMaximum number of texts to embed in each batch`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/chunk_size)


## 方法 {#methods}


- <span id="member-validate_environment-0"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-openai/embeddings/azure/AzureOpenAIEmbeddings/validate_environment)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/azure.py#L15)

## 继承的成员 {#inherited-members}

### `OpenAIEmbeddings`

- <span id="inherited-OpenAIEmbeddings-client-0"></span>[`client: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/client)
- <span id="inherited-OpenAIEmbeddings-async_client-1"></span>[`async_client: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/async_client)
- <span id="inherited-OpenAIEmbeddings-model-2"></span>[`model: str`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model)
- <span id="inherited-OpenAIEmbeddings-dimensions-3"></span>[`dimensions: int | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/dimensions)
- <span id="inherited-OpenAIEmbeddings-openai_api_base-4"></span>[`openai_api_base: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_base)
- <span id="inherited-OpenAIEmbeddings-openai_proxy-5"></span>[`openai_proxy: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_proxy)
- <span id="inherited-OpenAIEmbeddings-embedding_ctx_length-6"></span>[`embedding_ctx_length: int`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embedding_ctx_length)
- <span id="inherited-OpenAIEmbeddings-openai_organization-7"></span>[`openai_organization: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_organization)
- <span id="inherited-OpenAIEmbeddings-allowed_special-8"></span>[`allowed_special: Literal['all'] | set[str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/allowed_special)
- <span id="inherited-OpenAIEmbeddings-disallowed_special-9"></span>[`disallowed_special: Literal['all'] | set[str] | Sequence[str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/disallowed_special)
- <span id="inherited-OpenAIEmbeddings-max_retries-10"></span>[`max_retries: int`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/max_retries)
- <span id="inherited-OpenAIEmbeddings-request_timeout-11"></span>[`request_timeout: float | tuple[float, float] | Any | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/request_timeout)
- <span id="inherited-OpenAIEmbeddings-headers-12"></span>[`headers: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/headers)
- <span id="inherited-OpenAIEmbeddings-tiktoken_enabled-13"></span>[`tiktoken_enabled: bool`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_enabled)
- <span id="inherited-OpenAIEmbeddings-tiktoken_model_name-14"></span>[`tiktoken_model_name: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_model_name)
- <span id="inherited-OpenAIEmbeddings-show_progress_bar-15"></span>[`show_progress_bar: bool`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/show_progress_bar)
- <span id="inherited-OpenAIEmbeddings-model_kwargs-16"></span>[`model_kwargs: dict[str, Any]`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model_kwargs)
- <span id="inherited-OpenAIEmbeddings-skip_empty-17"></span>[`skip_empty: bool`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/skip_empty)
- <span id="inherited-OpenAIEmbeddings-default_headers-18"></span>[`default_headers: Mapping[str, str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/default_headers)
- <span id="inherited-OpenAIEmbeddings-default_query-19"></span>[`default_query: Mapping[str, object] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/default_query)
- <span id="inherited-OpenAIEmbeddings-retry_min_seconds-20"></span>[`retry_min_seconds: int`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/retry_min_seconds)
- <span id="inherited-OpenAIEmbeddings-retry_max_seconds-21"></span>[`retry_max_seconds: int`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/retry_max_seconds)
- <span id="inherited-OpenAIEmbeddings-http_client-22"></span>[`http_client: Any | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_client)
- <span id="inherited-OpenAIEmbeddings-http_async_client-23"></span>[`http_async_client: Any | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_async_client)
- <span id="inherited-OpenAIEmbeddings-check_embedding_ctx_length-24"></span>[`check_embedding_ctx_length: bool`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/check_embedding_ctx_length)
- <span id="inherited-OpenAIEmbeddings-model_config-25"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model_config)
- <span id="inherited-OpenAIEmbeddings-build_extra-0"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/build_extra)
- <span id="inherited-OpenAIEmbeddings-embed_documents-1"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embed_documents)
- <span id="inherited-OpenAIEmbeddings-aembed_documents-2"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_documents)
- <span id="inherited-OpenAIEmbeddings-embed_query-3"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embed_query)
- <span id="inherited-OpenAIEmbeddings-aembed_query-4"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_query)

### `Embeddings`

- <span id="inherited-Embeddings-embed_documents-0"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_documents)
- <span id="inherited-Embeddings-embed_query-1"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/embed_query)
- <span id="inherited-Embeddings-aembed_documents-2"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_documents)
- <span id="inherited-Embeddings-aembed_query-3"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-core/embeddings/embeddings/Embeddings/aembed_query)


## 相关指南 {#related-docs}

- [Azure AI Search integration](https://docs.langchain.com/oss/python/integrations/retrievers/azure_ai_search)
- [Azure AI Search integration](https://docs.langchain.com/oss/python/integrations/vectorstores/azuresearch)
- [Azure Cosmos DB mongo vcore integration](https://docs.langchain.com/oss/python/integrations/vectorstores/azure_cosmos_db_mongo_vcore)
- [Azure Cosmos DB NoSQL integration](https://docs.langchain.com/oss/python/integrations/vectorstores/azure_cosmos_db_no_sql)
- [Azure database for postgresql - flexible server integration](https://docs.langchain.com/oss/python/integrations/vectorstores/azure_db_for_postgresql)
