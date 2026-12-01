---
source: "https://reference.langchain.com/python/langsmith/client/Client/api_url"
title: "api_url"
kind: "attribute"
descriptionZh: "此客户端用于访问 LangSmith API 的基准 URL。若配置多个写入端点，首个端点用于读取。"
qualifiedName: "langsmith.client.Client.api_url"
version: "0.14.17"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/src/langsmith/client.py#L1294"
licenseSource: "https://github.com/langchain-ai/langsmith-python/blob/15dd2a789f976bbbafd803b26d0f25c08b5ed527/LICENSE"
---

此客户端用于访问 LangSmith API 的基准 URL。若配置多个写入端点，首个端点用于读取。

## 签名 {#signature}

```python
api_url = next(iter(self._write_api_urls))
```

签名中的赋值来自客户端初始化，具体取值由配置决定。
