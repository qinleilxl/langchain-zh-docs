---
source: https://reference.langchain.com/python/langchain/agents/middleware/summarization/ContextSize
title: ContextSize
kind: type
descriptionZh: 表示对话上下文长度的类型别名，可按消息数、token 数或模型输入限制的比例指定。
qualifiedName: langchain.agents.middleware.summarization.ContextSize
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L189
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
ContextSize = ContextFraction | ContextTokens | ContextMessages
```

每种形式都是一个二元组。用于 [`SummarizationMiddleware`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware) 时，`trigger` 表示何时开始摘要，`keep` 表示摘要后保留多少近期上下文。

| 成员类型 | 示例 | 含义 |
| --- | --- | --- |
| `ContextFraction` | `("fraction", 0.5)` | 模型最大输入 token 数的 50%。 |
| `ContextTokens` | `("tokens", 3000)` | 3,000 个 token。 |
| `ContextMessages` | `("messages", 50)` | 50 条消息。 |

## 示例 {#examples}

```python
from langchain.agents.middleware.summarization import ContextSize

trigger: ContextSize = ("tokens", 3500)
keep: ContextSize = ("messages", 12)
```

如需同时满足多个条件，请使用 [`TriggerClause`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause)。
