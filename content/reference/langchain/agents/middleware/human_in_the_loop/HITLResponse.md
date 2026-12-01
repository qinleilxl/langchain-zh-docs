---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLResponse"
title: "HITLResponse"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.HITLResponse"
descriptionZh: "对 `HITLRequest` 的响应数据。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L289"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

对 `HITLRequest` 的响应数据。

## 签名 {#signature}

```python
class HITLResponse(TypedDict):
    decisions: list[Decision]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `decisions` | `list[Decision]` |

## 属性 {#properties}

- <span id="member-decisions-0"></span>[`decisions`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLResponse/decisions)：审查者做出的决定。
