---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest"
title: "ActionRequest"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.ActionRequest"
descriptionZh: "表示一个操作请求，包含名称、参数和说明。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L74"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

表示一个操作请求，包含名称、参数和说明。

## 签名 {#signature}

```python
class ActionRequest(TypedDict):
    name: str
    args: dict[str, Any]
    description: NotRequired[str]
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `name` | `str` |
| `args` | `dict[str, Any]` |
| `description` | `NotRequired[str]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest/name)：请求执行的操作名称。
- <span id="member-args-1"></span>[`args`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest/args)：执行该操作需要的键值参数，例如 `{"a": 1, "b": 2}`。
- <span id="member-description-2"></span>[`description`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ActionRequest/description)：待审查操作的说明。
