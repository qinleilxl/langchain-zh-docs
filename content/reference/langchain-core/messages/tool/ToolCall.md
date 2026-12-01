---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall
title: ToolCall
kind: class
descriptionZh: 表示 AI 请求调用工具。
qualifiedName: langchain_core.messages.tool.ToolCall
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L206
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示 AI 请求调用工具。

## 签名 {#signature}

```python
class ToolCall(TypedDict):
    name: str
    args: dict[str, Any]
    id: str | None
    type: NotRequired[Literal['tool_call']]
```

## 说明 {#description}

**示例：**

```python
{"name": "foo", "args": {"a": 1}, "id": "123"}
```

表示一次工具调用请求：调用名为 `'foo'` 的工具，传入参数 `{"a": 1}`，标识符为 `'123'`。

**工厂函数**

也可以通过工厂函数 `tool_call` 创建 `ToolCall`，好处如下：

* 创建时严格校验必填参数。

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    name: str,
    args: dict[str, Any],
    id: str | None,
    type: NotRequired[Literal['tool_call']],
)
```

| 名称 | 类型 |
| --- | --- |
| `name` | `str` |
| `args` | `dict[str, Any]` |
| `id` | `str \| None` |
| `type` | `NotRequired[Literal['tool_call']]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name: str`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall/name)
- <span id="member-args-1"></span>[`args: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall/args)
- <span id="member-id-2"></span>[`id: str | None`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall/id)
- <span id="member-type-3"></span>[`type: NotRequired[Literal['tool_call']]`](https://reference.langchain.com/python/langchain-core/messages/tool/ToolCall/type)

## 相关指南 {#related-docs}

- [单元测试](https://docs.langchain.com/oss/python/langchain/test/unit-testing)
