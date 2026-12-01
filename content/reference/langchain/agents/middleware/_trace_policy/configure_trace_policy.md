---
kind: "function"
source: "https://reference.langchain.com/python/langchain/agents/middleware/_trace_policy/configure_trace_policy"
title: "configure_trace_policy"
qualifiedName: "langchain.agents.middleware._trace_policy.configure_trace_policy"
descriptionZh: "设置当前进程内智能体中间件钩子追踪跨度的默认 `TracePolicy`。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/_trace_policy.py#L22"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

设置当前进程内智能体中间件钩子追踪跨度的默认 `TracePolicy`。

在进程启动时调用一次即可。中间件自己的 `trace_policy` 会整体覆盖该默认策略，不会逐字段合并。传入 `None` 可清除默认策略。

## 签名 {#signature}

```python
def configure_trace_policy(
    policy: TracePolicy | None,
) -> None:
    ...
```

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
