---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/startup_timeout"
title: "startup_timeout"
qualifiedName: "langchain.agents.middleware._execution.BaseExecutionPolicy.startup_timeout"
descriptionZh: "每条启动命令允许执行的最长时间，单位为秒，默认为 30 秒。不控制创建 Shell 子进程的用时。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L70"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

每条启动命令允许执行的最长时间，单位为秒，默认为 30 秒。不控制创建 Shell 子进程的用时。

## 签名 {#signature}

```python
startup_timeout: float = 30.0
```
