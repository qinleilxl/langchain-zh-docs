---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelError/is_retryable"
title: "is_retryable"
qualifiedName: "langchain_core.exceptions.ModelError.is_retryable"
descriptionZh: "指示重试同一模型请求是否有可能成功。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L85"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

指示重试同一模型请求是否有可能成功。

默认值为 `False`。子类可覆盖此标记；它既不会触发重试，也不保证重试成功。

## 签名 {#signature}

~~~python
is_retryable: bool = False
~~~
