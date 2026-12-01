---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/user"
title: "user"
qualifiedName: "langchain.agents.middleware._execution.DockerExecutionPolicy.user"
descriptionZh: "指定容器内运行 Shell 的用户。提供时必须是非空字符串；`None` 表示不覆盖镜像配置的用户。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L293"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

指定容器内运行 Shell 的用户。提供时必须是非空字符串；`None` 表示不覆盖镜像配置的用户。

## 签名 {#signature}

```python
user: str | None = None
```
