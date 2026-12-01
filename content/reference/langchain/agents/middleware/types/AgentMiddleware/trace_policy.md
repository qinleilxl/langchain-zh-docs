---
kind: "attribute"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/trace_policy"
title: "trace_policy"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.trace_policy"
descriptionZh: "可选的追踪策略，用于控制中间件钩子对应的 span（`wrap_model_call`、`wrap_tool_call` 及 `before_*`、`after_*` 节点钩子）。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L405"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

可选的追踪策略，用于控制中间件钩子对应的 span（`wrap_model_call`、`wrap_tool_call` 及 `before_*`、`after_*` 节点钩子）。

默认值为 `None`，按通常方式记录钩子的 span。可用 `TracePolicy` 控制记录内容，例如用 `TracePolicy(process_inputs=omit_payload)` 省略对话的 `messages` 和 `state` 数据，同时保留 span 和计时信息。内层模型调用的 span 仍会记录消息。

## 签名 {#signature}

```python
trace_policy: TracePolicy | None = None
```
