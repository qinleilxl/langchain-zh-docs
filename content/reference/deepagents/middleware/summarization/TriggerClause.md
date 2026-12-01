---
source: https://reference.langchain.com/python/deepagents/middleware/summarization/TriggerClause
title: TriggerClause
kind: class
descriptionZh: 用字典表达的摘要触发条件；只有全部指定条件都达到时才触发。
qualifiedName: deepagents.middleware.summarization.TriggerClause
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/summarization.py#L187
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

用字典表达的摘要触发条件；只有全部指定条件都达到时才触发。

## 签名 {#signature}

```python
TriggerClause()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    tokens: int,
    messages: int,
    fraction: float,
)
```

## 字段与属性 {#properties}

- <span id="member-tokens-0"></span>[`tokens`](https://reference.langchain.com/python/deepagents/middleware/summarization/TriggerClause/tokens)（`int`）：Token 数达到或超过此值时满足该条件。
- <span id="member-messages-1"></span>[`messages`](https://reference.langchain.com/python/deepagents/middleware/summarization/TriggerClause/messages)（`int`）：消息条数达到或超过此值时满足该条件。
- <span id="member-fraction-2"></span>[`fraction`](https://reference.langchain.com/python/deepagents/middleware/summarization/TriggerClause/fraction)（`float`）：Token 数达到模型上下文窗口的此比例时满足该条件。
