---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware"
title: "ModelRefusalMiddleware"
qualifiedName: "langchain.agents.middleware.model_refusal.ModelRefusalMiddleware"
descriptionZh: "响应包含标准拒绝内容块时，抛出 `ModelRefusalError`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/model_refusal.py#L39"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

响应包含标准拒绝内容块时，抛出 `ModelRefusalError`。

在 `create_agent` 中加入此中间件，可将明确拒绝视为错误，而非成功返回的最终答复。未加入此中间件时，模型调用仍会返回消息，包括拒绝内容。

将它放在 `ModelFallbackMiddleware` 之后，回退中间件才能捕获该错误。检测到拒绝之前，部分流式内容可能已经发出。此中间件不根据文本猜测模型是否拒绝，也不会重试被拒绝的请求。

## 签名 {#signature}

```python
class ModelRefusalMiddleware(AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]):
    ...
```

## 继承关系 {#extends}

- `AgentMiddleware[AgentState[ResponseT], ContextT, ResponseT]`

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware/trace_policy)：此中间件的追踪策略，通过 `omit_payload` 省略追踪输入的载荷。

## 方法 {#methods}

- <span id="member-wrap_model_call-0"></span>[`wrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware/wrap_model_call)：检查已完成的同步模型响应是否包含拒绝内容。
- <span id="member-awrap_model_call-1"></span>[`awrap_model_call()`](https://reference.langchain.com/python/langchain/agents/middleware/model_refusal/ModelRefusalMiddleware/awrap_model_call)：检查已完成的异步模型响应是否包含拒绝内容。

## 继承的成员 {#inherited-members}

### `AgentMiddleware`

- <span id="inherited-AgentMiddleware-state_schema-0"></span>[`state_schema`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/state_schema)
- <span id="inherited-AgentMiddleware-tools-1"></span>[`tools`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/tools)
- <span id="inherited-AgentMiddleware-transformers-2"></span>[`transformers`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/transformers)
- <span id="inherited-AgentMiddleware-name-3"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/name)
- <span id="inherited-AgentMiddleware-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_agent)
- <span id="inherited-AgentMiddleware-abefore_agent-1"></span>[`abefore_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_agent)
- <span id="inherited-AgentMiddleware-before_model-2"></span>[`before_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model)
- <span id="inherited-AgentMiddleware-abefore_model-3"></span>[`abefore_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/abefore_model)
- <span id="inherited-AgentMiddleware-after_model-4"></span>[`after_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_model)
- <span id="inherited-AgentMiddleware-aafter_model-5"></span>[`aafter_model()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_model)
- <span id="inherited-AgentMiddleware-after_agent-6"></span>[`after_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/after_agent)
- <span id="inherited-AgentMiddleware-aafter_agent-7"></span>[`aafter_agent()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent)
- <span id="inherited-AgentMiddleware-wrap_tool_call-8"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/wrap_tool_call)
- <span id="inherited-AgentMiddleware-awrap_tool_call-9"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/awrap_tool_call)

## 相关指南 {#related-docs}

- [预置中间件](https://docs.langchain.com/oss/python/langchain/middleware/built-in)
- [结构化输出](https://docs.langchain.com/oss/python/langchain/structured-output)
