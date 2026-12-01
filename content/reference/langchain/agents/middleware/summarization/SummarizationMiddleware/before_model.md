---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware/before_model"
title: "before_model"
qualifiedName: "langchain.agents.middleware.summarization.SummarizationMiddleware.before_model"
descriptionZh: "在调用模型前处理消息，必要时触发摘要。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L478"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在调用模型前处理消息，必要时触发摘要。

## 签名 {#signature}

```python
def before_model(
    self,
    state: AgentState[Any],
    runtime: Runtime[ContextT],
) -> dict[str, Any] | None:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="state"></span>`state` | `AgentState[Any]` | 是 | 智能体状态。 |
| <span id="runtime"></span>`runtime` | `Runtime[ContextT]` | 是 | 运行时环境。 |

## 返回值 {#returns}

`dict[str, Any] | None`

如果生成了摘要，返回包含摘要消息的状态更新。

## 异常 {#raises}

- `Exception`：所有重试用完后仍无法生成摘要时抛出。

## 相关指南 {#related-docs}

- [自定义中间件](https://docs.langchain.com/oss/python/langchain/middleware/custom)
- [Managed Deep Agents 运行时](https://docs.langchain.com/langsmith/managed-deep-agents-runtime)
- [运行时](https://docs.langchain.com/oss/python/langchain/runtime)
- [短期记忆](https://docs.langchain.com/oss/python/langchain/short-term-memory)
