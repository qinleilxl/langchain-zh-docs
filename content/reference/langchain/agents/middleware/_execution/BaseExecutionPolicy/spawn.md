---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_execution/BaseExecutionPolicy/spawn"
title: "spawn"
qualifiedName: "langchain.agents.middleware._execution.BaseExecutionPolicy.spawn"
descriptionZh: "按具体执行策略启动用于持久会话的 Shell 进程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_execution.py#L80"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

按具体执行策略启动用于持久会话的 Shell 进程。

## 签名 {#signature}

```python
@abc.abstractmethod
def spawn(
    self,
    *,
    workspace: Path,
    env: Mapping[str, str],
    command: Sequence[str],
) -> subprocess.Popen[str]:
    ...
```

**说明：** `workspace` 是会话的工作目录，`env` 是会话的环境变量映射，`command` 是启动 Shell 的参数序列。启动方式和访问边界由具体执行策略决定。
