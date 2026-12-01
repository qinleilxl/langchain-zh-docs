---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/DEFAULT_TOOL_DESCRIPTION"
title: "DEFAULT_TOOL_DESCRIPTION"
qualifiedName: "langchain.agents.middleware.shell_tool.DEFAULT_TOOL_DESCRIPTION"
descriptionZh: "模型收到的默认 Shell 工具说明，包括工作目录、路径、命令超时和输出截断等使用约定。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L59"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

模型收到的默认 Shell 工具说明，包括工作目录、路径、命令超时和输出截断等使用约定。

## 签名 {#signature}

```python
DEFAULT_TOOL_DESCRIPTION = (
    "Execute a shell command inside a persistent session. Before running a command, "
    "confirm the working directory is correct (e.g., inspect with `ls` or `pwd`) and ensure "
    "any parent directories exist. Prefer absolute paths and quote paths containing spaces, "
    'such as `cd "/path/with spaces"`. Chain multiple commands with `&&` or `;` instead of '
    "embedding newlines. Avoid unnecessary `cd` usage unless explicitly required so the "
    "session remains stable. Outputs may be truncated when they become very large, and long "
    "running commands will be terminated once their configured timeout elapses."
)
```

## 工具说明中文释义 {#notice-translation}

此工具在持久会话中执行 Shell 命令。执行前先确认工作目录正确，并检查所需的上级目录是否存在。优先使用绝对路径，路径包含空格时加上引号。需要将多条命令连在一起时，可使用 Shell 的连接符，避免直接插入换行。除非任务需要，尽量不改变会话的工作目录。输出过长时可能被截断；命令达到配置的执行时限时会终止。

输出截断或脱敏并不能限制命令对主机、文件和网络的访问；这些权限取决于会话的执行策略和部署环境。
