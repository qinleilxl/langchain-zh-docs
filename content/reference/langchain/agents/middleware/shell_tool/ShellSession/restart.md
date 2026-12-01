---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/restart"
title: "restart"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellSession.restart"
descriptionZh: "重启 Shell 进程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L186"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

重启 Shell 进程。

## 签名 {#signature}

```python
def restart(
    self,
) -> None:
    ...
```

**说明：** 使用执行策略的关闭时限停止现有进程，再启动新进程。此低层方法不运行中间件配置的启动命令。
