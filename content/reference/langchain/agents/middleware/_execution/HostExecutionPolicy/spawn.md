---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/HostExecutionPolicy/spawn"
title: "spawn"
qualifiedName: "langchain.agents.middleware._execution.HostExecutionPolicy.spawn"
descriptionZh: "在受信任的主机环境中启动 Shell 进程，并在平台支持时应用配置的资源上限。此方法不提供文件系统或网络隔离。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L131"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在受信任的主机环境中启动 Shell 进程，并在平台支持时应用配置的资源上限。此方法不提供文件系统或网络隔离。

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
