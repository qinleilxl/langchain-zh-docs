---
kind: "class"
source: "https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest"
title: "ToolApprovalRequest"
qualifiedName: "langchain.agents.middleware.human_in_the_loop.ToolApprovalRequest"
descriptionZh: "在 `per_call` 模式下，每个需要审查的工具调用都会触发一次中断，此类型即为中断值。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/human_in_the_loop.py#L174"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

在 `per_call` 模式下，每个需要审查的工具调用都会触发一次中断，此类型即为中断值。

代替 `HITLRequest`。回复时，以中断 ID 为键提供一个 `Decision`，无需构造 `HITLResponse`。中断的 `response_schema` 会列出该工具允许的决定；若允许编辑，还会包含该工具的参数模式。

## 签名 {#signature}

```python
class ToolApprovalRequest(TypedDict):
    type: Literal['tool_approval']
    tool_call_id: str
    name: str
    args: dict[str, Any]
    description: str
```

## 继承关系 {#extends}

- [`TypedDict`](https://docs.python.org/3/library/typing.html#typing.TypedDict)

## 字典字段 {#constructors}

<span id="member-__init__-0"></span>

| 名称 | 类型 |
| ------ | ------ |
| `type` | `Literal['tool_approval']` |
| `tool_call_id` | `str` |
| `name` | `str` |
| `args` | `dict[str, Any]` |
| `description` | `str` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest/type)：固定为 `"tool_approval"`，用于告知客户端如何解读这个中断。
- <span id="member-tool_call_id-1"></span>[`tool_call_id`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest/tool_call_id)：此次审批对应的模型工具调用 ID。
- <span id="member-name-2"></span>[`name`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest/name)：模型请求调用的工具名称。
- <span id="member-args-3"></span>[`args`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest/args)：模型请求使用的工具参数。
- <span id="member-description-4"></span>[`description`](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/ToolApprovalRequest/description)：向审查者展示的文本。
