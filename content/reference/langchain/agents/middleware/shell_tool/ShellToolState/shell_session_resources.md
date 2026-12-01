---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolState/shell_session_resources"
title: "shell_session_resources"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolState.shell_session_resources"
descriptionZh: "智能体当前运行所用的 Shell 会话资源；私有状态，不写入检查点。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L107"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

智能体当前运行所用的 Shell 会话资源；私有状态，不写入检查点。

## 签名 {#signature}

```python
shell_session_resources: NotRequired[Annotated[_SessionResources | None, UntrackedValue, PrivateStateAttr]]
```
