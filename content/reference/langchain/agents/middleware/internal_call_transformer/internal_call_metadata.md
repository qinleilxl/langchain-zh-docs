---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/internal_call_transformer/internal_call_metadata"
title: "internal_call_metadata"
qualifiedName: "langchain.agents.middleware.internal_call_transformer.internal_call_metadata"
descriptionZh: "返回用于标记中间件内部模型调用的元数据。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/internal_call_transformer.py#L34"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

返回用于标记中间件内部模型调用的元数据。

## 签名 {#signature}

```python
def internal_call_metadata() -> dict[str, Any]:
    ...
```

## 返回值 {#returns}

`dict[str, Any]`

要合并到模型调用的 `config["metadata"]` 中的映射。
