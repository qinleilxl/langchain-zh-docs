---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/stop"
title: "stop"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellSession.stop"
descriptionZh: "停止 Shell 子进程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L191"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

停止 Shell 子进程。

## 签名 {#signature}

```python
def stop(
    self,
    timeout: float,
) -> None:
    ...
```

**说明：** `timeout` 以秒为单位。未创建子进程时直接返回；已创建时会尝试正常关闭，等候超时后终止进程。
