---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/start"
title: "start"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellSession.start"
descriptionZh: "启动 Shell 子进程及其输出读取线程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L147"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

启动 Shell 子进程及其输出读取线程。

## 签名 {#signature}

```python
def start(
    self,
) -> None:
    ...
```

## 异常 {#raises}

- `RuntimeError`：Shell 会话的管道初始化失败时抛出。

**说明：** 如果会话进程已在运行，直接返回。
