---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/_ShellToolInput/restart"
title: "restart"
qualifiedName: "langchain.agents.middleware.shell_tool._ShellToolInput.restart"
descriptionZh: "是否重启 Shell 会话。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L497"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

是否重启 Shell 会话。

## 签名 {#signature}

```python
restart: bool | None = None
```

**说明：** 只有不提供命令时，才能将此字段设为 `True` 来请求重启会话。
