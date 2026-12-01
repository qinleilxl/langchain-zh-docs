---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HumanInTheLoopMiddleware/after_model"
title: "after_model"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.HumanInTheLoopMiddleware.after_model"
descriptionZh: "在收到 `AIMessage` 后触发相关工具调用的中断流程。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L760"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在收到 `AIMessage` 后触发相关工具调用的中断流程。

## 签名 {#signature}

```python
def after_model(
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

## 异常 {#raises}

- `ValueError`：人工决定的数量与被中断的工具调用数量不一致时抛出。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
