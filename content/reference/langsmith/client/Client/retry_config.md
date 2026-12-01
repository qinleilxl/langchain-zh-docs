---
source: "https://reference.langchain.com/python/langsmith/client/Client/retry_config"
title: "retry_config"
kind: "attribute"
descriptionZh: "此客户端的 HTTP 重试配置。未传入 `retry_config` 时，采用 SDK 的默认重试配置。"
qualifiedName: "langsmith.client.Client.retry_config"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1323"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

此客户端的 HTTP 重试配置。未传入 `retry_config` 时，采用 SDK 的默认重试配置。

## 签名 {#signature}

```python
retry_config = retry_config or _default_retry_config()
```
