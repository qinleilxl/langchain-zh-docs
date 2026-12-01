---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitState"
title: "ModelCallLimitState"
qualifiedName: "langchain.agents.middleware.model_call_limit.ModelCallLimitState"
descriptionZh: "`ModelCallLimitMiddleware` 使用的状态模式。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_call_limit.py#L24"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

`ModelCallLimitMiddleware` 使用的状态模式。

在 `AgentState` 的基础上添加用于记录模型调用次数的字段。

## 签名 {#signature}

```python
class ModelCallLimitState(AgentState[ResponseT]):
    ...
```

## 继承关系 {#extends}

- `AgentState[ResponseT]`

## 类型参数 {#type-parameters}

- `ResponseT`：结构化响应的类型，默认为 `Any`。

## 属性 {#properties}

- <span id="member-thread_model_call_count-0"></span>[`thread_model_call_count`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitState/thread_model_call_count)：记录同一会话线程跨多次智能体运行的模型调用累计次数。
- <span id="member-run_model_call_count-1"></span>[`run_model_call_count`](https://reference.langchain.com/python/langchain/agents/middleware/model_call_limit/ModelCallLimitState/run_model_call_count)：记录一次智能体运行中的模型调用计数。

## 继承的成员 {#inherited-members}

### `AgentState`

- <span id="inherited-AgentState-messages-0"></span>[`messages`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/messages)
- <span id="inherited-AgentState-jump_to-1"></span>[`jump_to`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/jump_to)
- <span id="inherited-AgentState-structured_response-2"></span>[`structured_response`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentState/structured_response)
