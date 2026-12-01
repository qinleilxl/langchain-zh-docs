---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_api_key"
title: "anthropic_api_key"
kind: "attribute"
descriptionZh: "未提供时，自动读取环境变量 ANTHROPIC_API_KEY。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.anthropic_api_key"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1432"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

未提供时，自动读取环境变量 `ANTHROPIC_API_KEY`。

如果启用了 `LANGSMITH_GATEWAY` 且基础 URL 指向该网关，则改用 `LANGSMITH_GATEWAY_API_KEY`。


## 签名 {#signature}


~~~python
anthropic_api_key: SecretStr = Field(default=SecretStr(''), alias='api_key')
~~~
