---
source: "https://reference.langchain.com/python/langchain-openai/embeddings/base/OpenAIEmbeddings/openai_organization"
title: "openai_organization"
kind: "attribute"
descriptionZh: "调用 API 使用的 OpenAI 组织 ID。"
status: "translated"
qualifiedName: "langchain_openai.embeddings.base.OpenAIEmbeddings.openai_organization"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/langchain_openai/embeddings/base.py#L244"
licenseSource: "https://github.com/langchain-ai/langchain/blob/b5e6e31da4fdf1ae425fad12e1ecbbcb36959482/libs/partners/openai/LICENSE"
---

调用 API 使用的 OpenAI 组织 ID。

未显式提供时，自动从环境变量 `OPENAI_ORG_ID` 读取。


## 签名 {#signature}


~~~python
openai_organization: str | None = Field(alias='organization', default_factory=from_env(['OPENAI_ORG_ID', 'OPENAI_ORGANIZATION'], default=None))
~~~
