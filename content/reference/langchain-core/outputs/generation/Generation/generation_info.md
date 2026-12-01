---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/outputs/generation/Generation/generation_info"
title: "generation_info"
qualifiedName: "langchain_core.outputs.generation.Generation.generation_info"
descriptionZh: "提供商返回的原始响应信息。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/outputs/generation.py#L28"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

提供商返回的原始响应信息。

例如生成结束的原因或 token 的对数概率。没有额外信息时为 `None`。

## 签名 {#signature}

~~~python
generation_info: dict[str, Any] | None = None
~~~
