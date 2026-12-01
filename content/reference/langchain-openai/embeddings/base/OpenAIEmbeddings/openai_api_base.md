---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_api_base"
title: "openai_api_base"
kind: "attribute"
descriptionZh: "API 请求的基础 URL。不使用代理或服务模拟器时，可不设置此项。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_api_base"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L208"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

API 请求的基础 URL。不使用代理或服务模拟器时，可不设置此项。

按以下顺序查找，取第一个匹配值：

1. 显式传入的关键字参数 `base_url`（或 `openai_api_base`）。
2. 环境变量 `OPENAI_API_BASE`，由 LangChain 在初始化时读取。
3. 环境变量 `OPENAI_BASE_URL`，由底层 `openai` SDK 客户端读取。


## 签名 {#signature}


~~~python
openai_api_base: str | None = Field(alias='base_url', default_factory=from_env('OPENAI_API_BASE', default=None))
~~~
