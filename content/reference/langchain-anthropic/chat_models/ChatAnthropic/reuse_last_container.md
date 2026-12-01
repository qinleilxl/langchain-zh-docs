---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/ChatAnthropic/reuse_last_container"
title: "reuse_last_container"
kind: "attribute"
descriptionZh: "执行代码时，自动复用最近一次响应中的容器。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.ChatAnthropic.reuse_last_container"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L1586"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

执行代码时，自动复用最近一次响应中的容器。

使用内置的[代码执行工具](https://docs.langchain.com/oss/python/integrations/chat/anthropic#code-execution)时，模型响应会包含容器元数据。设置 `reuse_last_container=True` 后，后续调用会自动复用最近一次响应中的容器。


## 签名 {#signature}


~~~python
reuse_last_container: bool | None = None
~~~
