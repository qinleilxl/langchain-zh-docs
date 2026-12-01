---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/stop_sequences"
title: "stop_sequences"
kind: "attribute"
descriptionZh: "向模型发起请求时默认使用的停止序列。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.stop_sequences"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1420"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

向模型发起请求时默认使用的停止序列。


## 签名 {#signature}


~~~python
stop_sequences: list[str] | None = Field(None, alias='stop')
~~~
