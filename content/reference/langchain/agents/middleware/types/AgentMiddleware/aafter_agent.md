---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/AgentMiddleware/aafter_agent"
title: "aafter_agent"
qualifiedName: "langchain.agents.middleware.types.AgentMiddleware.aafter_agent"
descriptionZh: "在智能体运行完成后执行的异步逻辑。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L663"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在智能体运行完成后执行的异步逻辑。

## 签名 {#signature}

```python
async def aafter_agent(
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

智能体运行结束后要应用的状态更新。
