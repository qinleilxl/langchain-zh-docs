---
source: https://reference.langchain.com/python/langchain/agents/middleware/summarization/TriggerClause
title: TriggerClause
kind: class
descriptionZh: 通过一个字典定义摘要触发条件，所有填写的阈值都要达到。
qualifiedName: langchain.agents.middleware.summarization.TriggerClause
version: 1.5.0
codeSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/summarization.py#L218
licenseSource: https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE
---

## 签名 {#signature}

```python
class TriggerClause(TypedDict, total=False):
    tokens: int
    messages: int
    fraction: float
```

## 构造 {#member-__init__-0}

通过字典字面量构造。三个键都不是必填项，只需提供实际要用的阈值。

## 字段 {#attributes}

### `tokens` {#member-tokens-0}

达到指定的 token 数。

### `messages` {#member-messages-1}

达到指定的消息条数。

### `fraction` {#member-fraction-2}

达到模型最大输入 token 数的指定比例。

## 示例 {#examples}

```python
from langchain.agents.middleware.summarization import TriggerClause

# 同时达到消息数和 token 数阈值。
by_size: TriggerClause = {"tokens": 4_500, "messages": 12}

# 中间件的 trigger 收到列表时，任何一项满足就触发。
trigger_items: list[TriggerClause] = [by_size, {"messages": 75}]
```

有关组合方式，见 [`SummarizationMiddleware.trigger`](https://reference.langchain.com/python/langchain/agents/middleware/summarization/SummarizationMiddleware#trigger)。
