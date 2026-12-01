---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/betas"
title: "betas"
kind: "attribute"
descriptionZh: "要启用的测试版功能列表。设置后，调用会通过 client.beta.messages.create 发送。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.betas"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1451"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

要启用的测试版功能列表。设置后，调用会通过 `client.beta.messages.create` 发送。

示例：`betas=["token-efficient-tools-2025-02-19"]`。


## 签名 {#signature}


~~~python
betas: list[str] | None = None
~~~
