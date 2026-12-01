---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/CodexSandboxExecutionPolicy/spawn"
title: "spawn"
qualifiedName: "langchain.agents.middleware._execution.CodexSandboxExecutionPolicy.spawn"
descriptionZh: "通过对应平台的 Codex CLI 沙箱启动持久 Shell，返回子进程对象。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L210"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

通过对应平台的 Codex CLI 沙箱启动持久 Shell，返回子进程对象。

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
