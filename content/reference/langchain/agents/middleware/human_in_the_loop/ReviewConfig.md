---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig"
title: "ReviewConfig"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.ReviewConfig"
descriptionZh: "审查 HITL 请求所用的策略。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L90"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

审查 HITL 请求所用的策略。

## 签名 {#signature}

```python
class ReviewConfig(TypedDict):
    action_name: str
    allowed_decisions: list[DecisionType]
    args_schema: NotRequired[dict[str, Any]]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `action_name` | `str` |
| `allowed_decisions` | `list[DecisionType]` |
| `args_schema` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-action_name-0"></span>[`action_name`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig/action_name)：此审查配置对应的操作名称。
- <span id="member-allowed_decisions-1"></span>[`allowed_decisions`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig/allowed_decisions)：此请求允许的决定。
- <span id="member-args_schema-2"></span>[`args_schema`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ReviewConfig/args_schema)：未使用：中间件不设置此值。
