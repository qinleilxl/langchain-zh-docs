---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/decisions/types/ClassifierResponse/usage"
title: "usage"
qualifiedName: "langchain_core.decisions.types.ClassifierResponse.usage"
descriptionZh: "提供方报告的请求 token 用量；未报告时为 None。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/decisions/types.py#L349"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供方报告的请求 token 用量；未报告时为 `None`。

提供方可以只给出 `input_tokens` 和 `output_tokens`。缺失的计数按 `0` 处理；未给出 `total_tokens` 时，默认取这两项之和。

## 签名 {#signature}

~~~python
usage: UsageMetadata | None = None
~~~
