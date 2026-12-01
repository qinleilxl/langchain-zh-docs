---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ResponseFormat"
title: "ResponseFormat"
kind: "alias"
descriptionZh: "用于结构化响应的各类策略组成的联合类型。"
qualifiedName: "langchain.agents.structured_output.ResponseFormat"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L473"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于结构化响应的各类策略组成的联合类型。

## 签名 {#signature}

```python
ResponseFormat = ToolStrategy[SchemaT] | ProviderStrategy[SchemaT] | AutoStrategy[SchemaT]
```

该类型接受 [`ToolStrategy`](/reference/python/langchain/agents/structured_output/ToolStrategy/)、[`ProviderStrategy`](/reference/python/langchain/agents/structured_output/ProviderStrategy/) 或 [`AutoStrategy`](/reference/python/langchain/agents/structured_output/AutoStrategy/)。
