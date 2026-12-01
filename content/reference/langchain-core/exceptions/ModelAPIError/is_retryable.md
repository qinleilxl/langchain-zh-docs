---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/exceptions/ModelAPIError/is_retryable"
title: "is_retryable"
qualifiedName: "langchain_core.exceptions.ModelAPIError.is_retryable"
descriptionZh: "标记此类模型调用故障可考虑重试。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/exceptions.py#L114"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

标记此类模型调用故障可考虑重试。

该属性覆盖 `ModelError` 的默认值，设为 `True`。提供商的暂时性服务器故障恢复后，同一请求可能成功。这一标记不会自动发起重试。

## 签名 {#signature}

~~~python
is_retryable: bool = True
~~~
