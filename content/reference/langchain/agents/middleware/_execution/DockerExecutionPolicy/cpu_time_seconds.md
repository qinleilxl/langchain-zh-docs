---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/cpu_time_seconds"
title: "cpu_time_seconds"
qualifiedName: "langchain.agents.middleware._execution.DockerExecutionPolicy.cpu_time_seconds"
descriptionZh: "Docker 执行策略不支持按秒限制累计 CPU 时间。必须保留 `None`；提供其他值会抛出 `RuntimeError`。CPU 容量使用 `cpus` 配置。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L290"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

Docker 执行策略不支持按秒限制累计 CPU 时间。必须保留 `None`；提供其他值会抛出 `RuntimeError`。CPU 容量使用 `cpus` 配置。

## 签名 {#signature}

```python
cpu_time_seconds: typing.Any | None = None
```
