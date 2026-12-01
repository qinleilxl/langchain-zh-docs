---
source: https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware
title: PatchToolCallsMiddleware
kind: class
descriptionZh: 修补消息历史中未得到响应的工具调用。
status: translated
qualifiedName: deepagents.middleware.patch_tool_calls.PatchToolCallsMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/patch_tool_calls.py#L11
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

修补消息历史中悬空的工具调用，即没有对应工具结果的调用。

## 签名 {#signature}

```python
PatchToolCallsMiddleware()
```

## 继承 {#extends}

- `AgentMiddleware`

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。

## 方法 {#methods}

- <span id="member-before_agent-0"></span>[`before_agent()`](https://reference.langchain.com/python/deepagents/middleware/patch_tool_calls/PatchToolCallsMiddleware/before_agent)：在智能体运行前，处理各条 `AIMessage` 中没有对应结果的工具调用。
