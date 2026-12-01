---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolState"
title: "ShellToolState"
qualifiedName: "langchain.agents.middleware.shell_tool.ShellToolState"
descriptionZh: "用于记录 Shell 会话资源的智能体状态扩展。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/shell_tool.py#L100"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用于记录 Shell 会话资源的智能体状态扩展。

## 签名 {#signature}

```python
class ShellToolState(AgentState[ResponseT]):
    ...
```

## 继承关系 {#extends}

- `AgentState[ResponseT]`

## 类型参数 {#type-parameters}

- `ResponseT`：结构化响应的类型，默认为 `Any`。

## 属性 {#properties}

- <span id="member-shell_session_resources-0"></span>[`shell_session_resources`](https://reference.langchain.com/python/langchain/agents/middleware/shell_tool/ShellToolState/shell_session_resources)：智能体当前运行所用的 Shell 会话资源；私有状态，不写入检查点。

## 继承的成员 {#inherited-members}

### `AgentState`

- <span id="inherited-AgentState-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/messages)
- <span id="inherited-AgentState-jump_to-1"></span>[`jump_to`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/jump_to)
- <span id="inherited-AgentState-structured_response-2"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/structured_response)
