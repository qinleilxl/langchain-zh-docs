---
source: "https://reference.langchain.com/python/langsmith/client/Client/timeout_ms"
title: "timeout_ms"
kind: "attribute"
descriptionZh: "连接超时与读取超时，单位为毫秒。传入单个整数时，两者使用相同值。默认分别为 10,000 和 60,000 毫秒。"
qualifiedName: "langsmith.client.Client.timeout_ms"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1324"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

连接超时与读取超时，单位为毫秒。传入单个整数时，两者使用相同值。默认分别为 10,000 和 60,000 毫秒。

## 签名 {#signature}

```python
timeout_ms = (timeout_ms, timeout_ms) if isinstance(timeout_ms, int) else timeout_ms or (10000, 60000)
```
