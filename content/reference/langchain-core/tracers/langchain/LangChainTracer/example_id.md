---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/example_id"
title: "example_id"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.example_id"
descriptionZh: "与根运行关联的参考示例 ID。字符串输入会转成 `UUID`，未指定时为 `None`。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L178"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

与根运行关联的参考示例 ID。字符串输入会转成 `UUID`，未指定时为 `None`。

## 签名 {#signature}

~~~python
example_id = (
    UUID(example_id) if isinstance(example_id, str) else example_id
)
~~~
