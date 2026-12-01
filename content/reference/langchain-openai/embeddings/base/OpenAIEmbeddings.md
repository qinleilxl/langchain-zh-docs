---
source: https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings
title: OpenAIEmbeddings
kind: class
descriptionZh: OpenAI 向量嵌入模型接口。
status: translated
qualifiedName: langchain_openai.embeddings.base.OpenAIEmbeddings
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L85
licenseSource: https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE
---

OpenAI 向量嵌入模型集成。


## 签名 {#signature}



```python
OpenAIEmbeddings()
```


## 说明和示例 {#description}


**配置：**

安装 `langchain_openai`，并设置环境变量 `OPENAI_API_KEY`。


```bash
pip install -U langchain_openai
export OPENAI_API_KEY="your-api-key"
```

**主要初始化参数：向量嵌入**
- `model`：要使用的 OpenAI 模型名称。
- `dimensions`：生成的向量嵌入维数，仅 `'text-embedding-3'` 及后续模型支持。

**主要初始化参数：客户端**
- `api_key`：OpenAI API 密钥。
- `organization`：OpenAI 组织 ID。未传入时，从环境变量 `OPENAI_ORG_ID` 读取。
- `max_retries`：生成向量时允许的最大重试次数。
- `request_timeout`：请求 OpenAI 生成 API 时的超时设置。

支持的全部初始化参数及说明见参数部分。

**创建实例：**


```python
from langchain_openai import OpenAIEmbeddings

embed = OpenAIEmbeddings(
    model="text-embedding-3-large"
    # With the `text-embedding-3` class
    # of models, you can specify the size
    # of the embeddings you want returned.
    # dimensions=1024
)
```

**生成单段文本的嵌入：**


```python
input_text = "The meaning of life is 42"
vector = embeddings.embed_query("hello")
print(vector[:3])
```

```python
[-0.024603435769677162, -0.007543657906353474, 0.0039630369283258915]
```

**生成多段文本的嵌入：**


```python
vectors = embeddings.embed_documents(["hello", "goodbye"])
# Showing only the first 3 coordinates
print(len(vectors))
print(vectors[0][:3])
```

```python
2
[-0.024603435769677162, -0.007543657906353474, 0.0039630369283258915]
```

**异步调用：**


```python
await embed.aembed_query(input_text)
print(vector[:3])

# multiple:
# await embed.aembed_documents(input_texts)
```

```python
[-0.009100092574954033, 0.005071679595857859, -0.0029193938244134188]
```


### 兼容 OpenAI 的 API（如 OpenRouter、Ollama、vLLM）


使用非 OpenAI 提供商时，设置 `check_embedding_ctx_length=False`，以发送原始文本而非 token，因为很多提供商不支持接收 token。也可以将 `encoding_format` 设为 `'float'`，避免 Base64 编码问题：


```python
from langchain_openai import OpenAIEmbeddings

embeddings = OpenAIEmbeddings(
    model="...",
    base_url="...",
    check_embedding_ctx_length=False,
)
```


## 继承 {#extends}


- `BaseModel`
- `Embeddings`


## 属性 {#properties}


- <span id="member-client-0"></span>[`client: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/client)
- <span id="member-async_client-1"></span>[`async_client: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/async_client)
- <span id="member-model-2"></span>[`model: str`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model)
- <span id="member-dimensions-3"></span>[`dimensions: int | NoneThe number of dimensions the resulting output embeddings should have. Only supported in 'text-embedding-3' and later models.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/dimensions)
- <span id="member-deployment-4"></span>[`deployment: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/deployment)
- <span id="member-openai_api_version-5"></span>[`openai_api_version: str | NoneVersion of the OpenAI API to use. Automatically inferred from env var OPENAI_API_VERSION if not provided.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_version)
- <span id="member-openai_api_base-6"></span>[`openai_api_base: str | NoneBase URL path for API requests, leave blank if not using a proxy or service emulator. Resolution order (first match wins): Explicit base_url (or openai_api_base) kwarg. Env var OPENAI_API_BASE (read by LangChain at init). Env var OPENAI_BASE_URL (read by the underlying openai SDK client).`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_base)
- <span id="member-openai_api_type-7"></span>[`openai_api_type: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_type)
- <span id="member-openai_proxy-8"></span>[`openai_proxy: str | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_proxy)
- <span id="member-embedding_ctx_length-9"></span>[`embedding_ctx_length: intThe maximum number of tokens to embed at once.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embedding_ctx_length)
- <span id="member-openai_api_key-10"></span>[`openai_api_key: SecretStr | Callable[[], str] | Callable[[], Awaitable[str]] | NoneAPI key to use for API calls. Automatically inferred from env var OPENAI_API_KEY if not provided.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_key)
- <span id="member-openai_organization-11"></span>[`openai_organization: str | NoneOpenAI organization ID to use for API calls. Automatically inferred from env var OPENAI_ORG_ID if not provided.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_organization)
- <span id="member-allowed_special-12"></span>[`allowed_special: Literal['all'] | set[str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/allowed_special)
- <span id="member-disallowed_special-13"></span>[`disallowed_special: Literal['all'] | set[str] | Sequence[str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/disallowed_special)
- <span id="member-chunk_size-14"></span>[`chunk_size: intMaximum number of texts to embed in each batch`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/chunk_size)
- <span id="member-max_retries-15"></span>[`max_retries: intMaximum number of retries to make when generating.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/max_retries)
- <span id="member-request_timeout-16"></span>[`request_timeout: float | tuple[float, float] | Any | NoneTimeout for requests to OpenAI completion API. Can be float, httpx.Timeout or None.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/request_timeout)
- <span id="member-headers-17"></span>[`headers: Any`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/headers)
- <span id="member-tiktoken_enabled-18"></span>[`tiktoken_enabled: boolSet this to False to use HuggingFace transformers tokenization. For non-OpenAI providers (OpenRouter, Ollama, vLLM, etc.), consider setting check_embedding_ctx_length=False instead, as it bypasses tokenization entirely.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_enabled)
- <span id="member-tiktoken_model_name-19"></span>[`tiktoken_model_name: str | NoneThe model name to pass to tiktoken when using this class. Tiktoken is used to count the number of tokens in documents to constrain them to be under a certain limit. By default, when set to None, this will be the same as the embedding model name. However, there are some cases where you may want to use this Embedding class with a model name not supported by tiktoken. This can include when using Azure embeddings or when using one of the many model providers that expose an OpenAI-like API but with different models. In those cases, in order to avoid erroring when tiktoken is called, you can specify a model name to use here.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/tiktoken_model_name)
- <span id="member-show_progress_bar-20"></span>[`show_progress_bar: boolWhether to show a progress bar when embedding.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/show_progress_bar)
- <span id="member-model_kwargs-21"></span>[`model_kwargs: dict[str, Any]Holds any model parameters valid for create call not explicitly specified.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model_kwargs)
- <span id="member-skip_empty-22"></span>[`skip_empty: boolWhether to skip empty strings when embedding or raise an error.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/skip_empty)
- <span id="member-default_headers-23"></span>[`default_headers: Mapping[str, str] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/default_headers)
- <span id="member-default_query-24"></span>[`default_query: Mapping[str, object] | None`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/default_query)
- <span id="member-retry_min_seconds-25"></span>[`retry_min_seconds: intMin number of seconds to wait between retries`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/retry_min_seconds)
- <span id="member-retry_max_seconds-26"></span>[`retry_max_seconds: intMax number of seconds to wait between retries`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/retry_max_seconds)
- <span id="member-http_client-27"></span>[`http_client: Any | NoneOptional httpx.Client. Only used for sync invocations. Must specify http_async_client as well if you'd like a custom client for async invocations.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_client)
- <span id="member-http_async_client-28"></span>[`http_async_client: Any | NoneOptional httpx.AsyncClient. Only used for async invocations. Must specify http_client as well if you'd like a custom client for sync invocations.`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/http_async_client)
- <span id="member-check_embedding_ctx_length-29"></span>[`check_embedding_ctx_length: boolWhether to check the token length of inputs and automatically split inputs longer than embedding_ctx_length. Set to False to send raw text strings directly to the API instead of tokenizing. Useful for many non-OpenAI providers (e.g. OpenRouter, Ollama, vLLM).`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/check_embedding_ctx_length)
- <span id="member-model_config-30"></span>[`model_config`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/model_config)


## 方法 {#methods}


- <span id="member-build_extra-0"></span>[`build_extra()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/build_extra)
- <span id="member-validate_environment-1"></span>[`validate_environment()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/validate_environment)
- <span id="member-embed_documents-2"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embed_documents)
- <span id="member-aembed_documents-3"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_documents)
- <span id="member-embed_query-4"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/embed_query)
- <span id="member-aembed_query-5"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/aembed_query)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L85)

## 相关指南 {#related-docs}

- [Custom workflow](https://docs.langchain.com/oss/python/langchain/multi-agent/custom-workflow)
- [Astra DB integration](https://docs.langchain.com/oss/python/integrations/vectorstores/astradb)
- [Azure AI Search integration](https://docs.langchain.com/oss/python/integrations/vectorstores/azuresearch)
- [Chroma 集成](https://docs.langchain.com/oss/python/integrations/vectorstores/chroma)
- [CockroachDB integrations](https://docs.langchain.com/oss/python/integrations/providers/cockroachdb)
