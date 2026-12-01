---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/anthropic_proxy"
title: "anthropic_proxy"
kind: "attribute"
descriptionZh: "Anthropic 客户端使用的代理，适用于每次 API 调用。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.anthropic_proxy"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1439"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 客户端使用的代理，适用于每次 API 调用。

未提供时，尝试读取环境变量 `ANTHROPIC_PROXY`。


## 签名 {#signature}


~~~python
anthropic_proxy: str | None = Field(default_factory=from_env('ANTHROPIC_PROXY', default=None))
~~~
