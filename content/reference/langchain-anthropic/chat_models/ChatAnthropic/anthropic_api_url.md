---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_api_url"
title: "anthropic_api_url"
kind: "attribute"
descriptionZh: "API 请求的基础 URL。只有使用代理或服务模拟器时才需要指定。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.anthropic_api_url"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1423"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

API 请求的基础 URL。只有使用代理或服务模拟器时才需要指定。

如果没有传入值，则先尝试读取 `ANTHROPIC_API_URL`；未设置时再读取 `ANTHROPIC_BASE_URL`。

如果设置了 `LANGSMITH_GATEWAY`，且前述两个环境变量都未提供地址，则使用该网关的地址。


## 签名 {#signature}


~~~python
anthropic_api_url: str | None = Field(default=None, alias='base_url')
~~~
