---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/Action"
title: "Action"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.Action"
descriptionZh: "表示一个操作，包含名称和参数。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L64"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示一个操作，包含名称和参数。

## 签名 {#signature}

```python
class Action(TypedDict):
    name: str
    args: dict[str, Any]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `name` | `str` |
| `args` | `dict[str, Any]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/Action/name)：请求执行的操作类型或名称，例如 `'add_numbers'`。
- <span id="member-args-1"></span>[`args`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/Action/args)：执行该操作需要的键值参数，例如 `{"a": 1, "b": 2}`。
