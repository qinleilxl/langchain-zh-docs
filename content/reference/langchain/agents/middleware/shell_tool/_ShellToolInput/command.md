---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_ShellToolInput/command"
title: "command"
qualifiedName: "langchain.agents.middleware.shell_tool._ShellToolInput.command"
descriptionZh: "要执行的 Shell 命令。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L494"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

要执行的 Shell 命令。

## 签名 {#signature}

```python
command: str | None = None
```

**说明：** 如果本次工具调用请求的是会话重启，必须省略此字段。
