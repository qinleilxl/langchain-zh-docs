---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain-core/tracers/langchain/LangChainTracer/tracing_metadata"
title: "tracing_metadata"
qualifiedName: "langchain_core.tracers.langchain.LangChainTracer.tracing_metadata"
descriptionZh: "仅用于追踪的默认元数据。提供映射时在构造中复制为字典；一般只补齐运行中缺少的键，但专用允许列表允许就近覆盖。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/tracers/langchain.py#L187"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

仅用于追踪的默认元数据。提供映射时在构造中复制为字典；一般只补齐运行中缺少的键，但专用允许列表允许就近覆盖。

## 签名 {#signature}

~~~python
tracing_metadata: dict[str, str] | None = (
    dict(metadata) if metadata is not None else None
)
~~~
