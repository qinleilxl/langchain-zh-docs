---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/cpu_time_seconds"
title: "cpu_time_seconds"
qualifiedName: "langchain.agents.middleware._execution.HostExecutionPolicy.cpu_time_seconds"
descriptionZh: "主机 Shell 进程的可选 CPU 时间上限，以秒计。提供时必须为正数，且依赖 Python 的 `resource` 模块。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

主机 Shell 进程的可选 CPU 时间上限，以秒计。提供时必须为正数，且依赖 Python 的 `resource` 模块。

## 签名 {#signature}

```python
cpu_time_seconds: int | None = None
```
