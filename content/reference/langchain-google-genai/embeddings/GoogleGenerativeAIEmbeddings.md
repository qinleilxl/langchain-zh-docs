---
source: https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings
title: GoogleGenerativeAIEmbeddings
kind: class
descriptionZh: Google GenAI 向量嵌入模型接口。
status: translated
qualifiedName: langchain_google_genai.embeddings.GoogleGenerativeAIEmbeddings
version: 4.5.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/langchain_google_genai/embeddings.py#L23
licenseSource: https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/LICENSE
---

Google 生成式 AI 向量嵌入。


### 仅限文本


虽然 `gemini-embedding-2-preview` 通过 Google GenAI SDK 原生支持多模态输入（文本、图片、视频、音频和 PDF），但 LangChain 的 `Embeddings` 接口（`embed_query` 和 `embed_documents`）目前只接受文本。如需生成多模态嵌入，请直接使用 Google GenAI SDK。


## 签名 {#signature}



```python
GoogleGenerativeAIEmbeddings()
```


## 说明和示例 {#description}


**配置：**


### 支持 Vertex AI 平台


自 `langchain-google-genai` 4.0.0 起提供。

`GoogleGenerativeAIEmbeddings` 现支持 **Gemini Developer API** 和 **Vertex AI 平台**两个后端。

**使用 Gemini Developer API（最简单的方式）：**

1. 设置 `GOOGLE_API_KEY` 环境变量（推荐），或者
2. 通过关键字参数 `google_api_key` 传入 API 密钥。

**使用 Vertex AI：**

设定 `vertexai=True` 并提供 `project`（可选 `location`）。

示例：

```python
from langchain_google_genai import GoogleGenerativeAIEmbeddings

# Gemini Developer API
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview"
)
embeddings.embed_query("What's our Q1 revenue?")

# Vertex AI
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview",
    project="my-project",
    vertexai=True,
)
```

**自动选择后端**（当 `vertexai=None` 或未指定时）：

1. 若已设置环境变量 `GOOGLE_GENAI_USE_VERTEXAI`，按该值选择。
2. 若提供 `credentials` 参数，使用 Vertex AI。
3. 若提供 `project` 参数，使用 Vertex AI。
4. 否则使用 Gemini Developer API。

**环境变量：**

| 变量 | 用途 | 后端 |
|----------|---------|---------|
| `GOOGLE_API_KEY` | API 密钥（首选） | 两者 |
| `GEMINI_API_KEY` | API 密钥（备用） | 两者 |
| `GOOGLE_GENAI_USE_VERTEXAI` | 是否强制使用 Vertex AI（`true` 或 `false`） | Vertex AI |
| `GOOGLE_CLOUD_PROJECT` | GCP 项目 ID | Vertex AI |
| `GOOGLE_CLOUD_LOCATION` | GCP 区域（默认：`us-central1`） | Vertex AI |
| `HTTPS_PROXY` | HTTP/HTTPS 代理 URL | 两者 |
| `SSL_CERT_FILE` | 自定义 SSL 证书文件 | 两者 |

为保证向后兼容，先检查 `GOOGLE_API_KEY`。`GEMINI_API_KEY` 是后来加入的，以便名称更贴合 API 的品牌。

**代理配置：**

请在初始化前设置：


```bash
export HTTPS_PROXY='http://username:password@proxy_uri:port'
export SSL_CERT_FILE='path/to/cert.pem'  # Optional: custom SSL certificate
```

如需使用 SOCKS5 代理或进行高级代理配置，请使用 `client_args` 参数：


```python
embeddings = GoogleGenerativeAIEmbeddings(
    model="gemini-embedding-2-preview",
    client_args={"proxy": "socks5://user:pass@host:port"},
)
```


## 继承 {#extends}


- `BaseModel`
- `Embeddings`


## 属性 {#properties}


- <span id="member-client-0"></span>[`client: AnyThe Google GenAI client instance.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/client)
- <span id="member-model-1"></span>[`model: strThe name of the embedding model to use.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/model)
- <span id="member-task_type-2"></span>[`task_type: str | NoneThe task type. Valid options include: 'TASK_TYPE_UNSPECIFIED' 'RETRIEVAL_QUERY' 'RETRIEVAL_DOCUMENT' 'SEMANTIC_SIMILARITY' 'CLASSIFICATION' 'CLUSTERING' 'QUESTION_ANSWERING' 'FACT_VERIFICATION' 'CODE_RETRIEVAL_QUERY' See TaskType for details.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/task_type)
- <span id="member-google_api_key-3"></span>[`google_api_key: SecretStr | NoneThe Google API key to use. If not provided, will check the env vars GOOGLE_API_KEY and GEMINI_API_KEY.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/google_api_key)
- <span id="member-credentials-4"></span>[`credentials: AnyCustom credentials for Vertex AI authentication. When provided, forces Vertex AI backend. Accepts a google.auth.credentials.Credentials object.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/credentials)
- <span id="member-vertexai-5"></span>[`vertexai: bool | NoneWhether to use Vertex AI backend. If None (default), backend is automatically determined: If GOOGLE_GENAI_USE_VERTEXAI env var is set, uses that value If credentials parameter is provided, uses Vertex AI If project parameter is provided, uses Vertex AI Otherwise, uses Gemini Developer API`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/vertexai)
- <span id="member-project-6"></span>[`project: str | NoneGoogle Cloud project ID (Vertex AI only). Falls back to GOOGLE_CLOUD_PROJECT env var if not provided.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/project)
- <span id="member-location-7"></span>[`location: str | NoneGoogle Cloud region (Vertex AI only). Defaults to GOOGLE_CLOUD_LOCATION env var, then 'us-central1'.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/location)
- <span id="member-base_url-8"></span>[`base_url: str | NoneThe base URL to use for the API client.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/base_url)
- <span id="member-additional_headers-9"></span>[`additional_headers: dict[str, str] | NoneAdditional HTTP headers to include in API requests.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/additional_headers)
- <span id="member-client_args-10"></span>[`client_args: dict[str, Any] | NoneAdditional arguments to pass to the underlying HTTP client. Applied to both sync and async clients.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/client_args)
- <span id="member-api_version-11"></span>[`api_version: str | NoneOverride the API version path segment in request URLs. Defaults to v1beta for the Gemini Developer API, where preview models and context caching are served, unless GOOGLE_GENAI_API_VERSION is set. Vertex AI uses the google-genai SDK default (v1beta1). Set this when targeting a proxy or gateway that expects a different API version segment (e.g. 'v1').`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/api_version)
- <span id="member-request_options-12"></span>[`request_options: dict | NoneA dictionary of request options to pass to the Google API client. Example: {'timeout': 10}`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/request_options)
- <span id="member-output_dimensionality-13"></span>[`output_dimensionality: int | NoneDefault output dimensionality for embeddings. If set, all embed calls use this dimension unless explicitly overridden.`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/output_dimensionality)
- <span id="member-model_config-14"></span>[`model_config`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/model_config)


## 方法 {#methods}


- <span id="member-embed_documents-0"></span>[`embed_documents()`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/embed_documents)
- <span id="member-embed_query-1"></span>[`embed_query()`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/embed_query)
- <span id="member-aembed_documents-2"></span>[`aembed_documents()`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/aembed_documents)
- <span id="member-aembed_query-3"></span>[`aembed_query()`](https://reference.langchain.com/python/langchain-google-genai/embeddings/GoogleGenerativeAIEmbeddings/aembed_query)


[在 GitHub 上查看源码](https://github.com/langchain-ai/langchain-google/blob/b9115a3f63cbb2a9731ff72e9bbc3991bd1cfbdd/libs/genai/langchain_google_genai/embeddings.py#L23)

## 相关指南 {#related-docs}

- [GoogleGenerativeAIEmbeddings 集成](https://docs.langchain.com/oss/python/integrations/embeddings/google_generative_ai)
- [Vector store integrations](https://docs.langchain.com/oss/python/integrations/vectorstores)
