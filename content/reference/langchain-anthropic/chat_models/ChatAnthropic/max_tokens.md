---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/max_tokens"
title: "max_tokens"
kind: "attribute"
descriptionZh: "每次生成允许输出的词元（token）数量。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.max_tokens"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1394"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

每次生成允许输出的词元（token）数量。

未指定时，根据模型配置档案中的 `max_output_tokens` 动态设置。

详见[模型配置档案](https://docs.langchain.com/oss/python/langchain/models#model-profiles)。


## 签名 {#signature}


~~~python
max_tokens: int | None = Field(default=None, alias='max_tokens_to_sample')
~~~
