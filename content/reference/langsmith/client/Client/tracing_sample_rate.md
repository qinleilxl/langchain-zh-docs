---
source: "https://reference.langchain.com/python/langsmith/client/Client/tracing_sample_rate"
title: "tracing_sample_rate"
kind: "attribute"
descriptionZh: "链路追踪采样率。取值范围为 0 到 1；1 表示记录所有链路，0 表示不记录。未配置采样时为 `None`。"
qualifiedName: "langsmith.client.Client.tracing_sample_rate"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1287"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

链路追踪采样率。取值范围为 0 到 1；1 表示记录所有链路，0 表示不记录。未配置采样时为 `None`。

## 签名 {#signature}

```python
tracing_sample_rate = _get_tracing_sampling_rate(tracing_sampling_rate)
```
