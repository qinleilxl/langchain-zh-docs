---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/DockerExecutionPolicy/spawn"
title: "spawn"
qualifiedName: "langchain.agents.middleware._execution.DockerExecutionPolicy.spawn"
descriptionZh: "为持久 Shell 会话启动配置好的 Docker 容器，返回承载该会话的 Docker CLI 子进程对象。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L314"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

为持久 Shell 会话启动配置好的 Docker 容器，返回承载该会话的 Docker CLI 子进程对象。

## 签名 {#signature}

```python
def spawn(
    self,
    *,
    workspace: Path,
    env: Mapping[str, str],
    command: Sequence[str],
) -> subprocess.Popen[str]:
    ...
```
