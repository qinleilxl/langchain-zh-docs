---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelRefusalError/raw_message"
title: "raw_message"
qualifiedName: "langchain_core.exceptions.ModelRefusalError.raw_message"
descriptionZh: "包含模型拒绝内容的原始消息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L166"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

包含模型拒绝内容的原始消息。

未提供时为 `None`。如果提供了消息，可从其 `content_blocks` 读取拒绝块；提供商特有的信息可保存在该块的 `extras` 中。

## 签名 {#signature}

~~~python
raw_message: BaseMessage | None
~~~
