---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/before_model"
title: "before_model"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.before_model"
descriptionZh: "在调用模型前执行的逻辑。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L457"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在调用模型前执行的逻辑。

## 签名 {#signature}

```python
def before_model(
    self,
    state: StateT,
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `StateT` | 是 | 当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | 运行时上下文。 |

## 返回值 {#returns}

`dict[str, Any] | None`

调用模型前要应用的智能体状态更新。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [Managed Deep Agents 运行时](https://docs.langchain.com/langsmith/managed-deep-agents-runtime)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
