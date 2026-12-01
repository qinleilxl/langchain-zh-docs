---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware/aafter_model"
title: "aafter_model"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.HumanInTheLoopMiddleware.aafter_model"
descriptionZh: "在收到 `AIMessage` 后异步触发相关工具调用的中断流程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L863"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在收到 `AIMessage` 后异步触发相关工具调用的中断流程。

## 签名 {#signature}

```python
async def aafter_model(
    self,
    state: AgentState[Any],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `AgentState[Any]` | 是 | 当前智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | 运行时上下文。 |

## 返回值 {#returns}

`dict[str, Any] | None`

包含修订后工具调用的更新消息。
