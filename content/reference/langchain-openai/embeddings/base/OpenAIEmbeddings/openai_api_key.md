---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_key"
title: "openai_api_key"
kind: "attribute"
descriptionZh: "调用 API 使用的密钥。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_api_key"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L234"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

调用 API 使用的密钥。

未显式提供时，自动从环境变量 `OPENAI_API_KEY` 读取。


## 签名 {#signature}


~~~python
openai_api_key: SecretStr | Callable[[], str] | Callable[[], Awaitable[str]] | None = Field(alias='api_key', default_factory=secret_from_env('OPENAI_API_KEY', default=None))
~~~
