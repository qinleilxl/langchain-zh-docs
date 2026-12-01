---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession"
title: "ShellSession"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellSession"
descriptionZh: "支持依次执行命令的持久 Shell 会话。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L125"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

支持依次执行命令的持久 Shell 会话。

## 签名 {#signature}

```python
ShellSession(
    workspace: Path,
    policy: BaseExecutionPolicy,
    command: tuple[str, ...],
    environment: Mapping[str, str],
)
```

## 构造方式 {#constructors}

<span id="member-__init__-0"></span>

```python
def __init__(
    self,
    workspace: Path,
    policy: BaseExecutionPolicy,
    command: tuple[str, ...],
    environment: Mapping[str, str],
) -> None:
    ...
```

| 名称 | 类型 |
| ------ | ------ |
| `workspace` | `Path` |
| `policy` | `BaseExecutionPolicy` |
| `command` | `tuple[str, ...]` |
| `environment` | `Mapping[str, str]` |

**说明：** 会话的执行边界由 `policy` 及所在环境决定。持久会话意味着同一个 Shell 进程可服务多次调用，并不意味着有额外隔离。

## 方法 {#methods}

- <span id="member-start-0"></span>[`start()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/start)：启动 Shell 子进程及其输出读取线程。
- <span id="member-restart-1"></span>[`restart()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/restart)：重启 Shell 进程。
- <span id="member-stop-2"></span>[`stop()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/stop)：停止 Shell 子进程。
- <span id="member-execute-3"></span>[`execute()`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellSession/execute)：在已启动的持久 Shell 会话中执行命令。
