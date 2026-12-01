---
source: "https://reference.langchain.com/python/langsmith/client/Client/info"
title: "info"
kind: "attribute"
descriptionZh: "获取 LangSmith API 的信息。"
qualifiedName: "langsmith.client.Client.info"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1859"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

获取 LangSmith API 的信息。

## 签名 {#signature}

```python
info: ls_schemas.LangSmithInfo
```

## 返回值 {#returns}

`ls_schemas.LangSmithInfo`。API 无法访问时，当前版本返回空的 `LangSmithInfo` 对象；上游说明中提到的 `None` 与当前实现不符。
