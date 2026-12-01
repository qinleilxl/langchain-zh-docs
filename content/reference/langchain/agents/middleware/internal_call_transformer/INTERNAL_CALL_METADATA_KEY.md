---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/INTERNAL_CALL_METADATA_KEY"
title: "INTERNAL_CALL_METADATA_KEY"
qualifiedName: "langchain.agents.middleware.internal_call_transformer.INTERNAL_CALL_METADATA_KEY"
descriptionZh: "用于标记中间件内部模型调用的元数据键。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py#L19"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于标记中间件内部模型调用的元数据键。

这个键独立于 `lc_source`，因此过滤不会改变 `lc_source` 的现有含义。

## 签名 {#signature}

```python
INTERNAL_CALL_METADATA_KEY = 'lc_internal_call'
```
