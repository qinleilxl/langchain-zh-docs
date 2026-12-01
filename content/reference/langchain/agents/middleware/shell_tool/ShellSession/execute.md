---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/execute"
title: "execute"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellSession.execute"
descriptionZh: "在已启动的持久 Shell 会话中执行命令。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L217"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在已启动的持久 Shell 会话中执行命令。

## 签名 {#signature}

```python
def execute(
    self,
    command: str,
    *,
    timeout: float,
) -> CommandExecutionResult:
    ...
```

**说明：** `timeout` 以秒为单位。会话未运行时会抛出 `RuntimeError`；需要限制可访问范围时，应在创建会话时配置适当的执行策略。超时后，函数尝试重启会话；成功重启时返回带有超时标记的结构化结果。
