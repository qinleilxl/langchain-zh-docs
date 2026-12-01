---
source: https://reference.langchain.com/python/langchain-core/messages/content/ToolCall
title: ToolCall
kind: class
descriptionZh: 表示 AI 请求调用工具。
qualifiedName: langchain_core.messages.content.ToolCall
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/content.py#L247
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

表示 AI 请求调用工具。

## 签名 {#signature}

```python
class ToolCall(TypedDict):
    type: Literal['tool_call']
    id: str | None
    name: str
    args: dict[str, Any]
    index: NotRequired[int | str]
    extras: NotRequired[dict[str, Any]]
```

## 说明 {#description}

**示例：**

```python
{"name": "foo", "args": {"a": 1}, "id": "123"}
```

表示一次工具调用请求：调用名为 `"foo"` 的工具，传入参数 `{"a": 1}`，标识符为 `"123"`。

**工厂函数**

也可以通过工厂函数 `create_tool_call` 创建 `ToolCall`，好处如下：

* 未提供 ID 时自动生成。
* 创建时严格校验必填参数。

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    type: Literal['tool_call'],
    id: str | None,
    name: str,
    args: dict[str, Any],
    index: NotRequired[int | str],
    extras: NotRequired[dict[str, Any]],
)
```

| 名称 | 类型 |
| --- | --- |
| `type` | `Literal['tool_call']` |
| `id` | `str \| None` |
| `name` | `str` |
| `args` | `dict[str, Any]` |
| `index` | `NotRequired[int \| str]` |
| `extras` | `NotRequired[dict[str, Any]]` |

## 属性 {#properties}

- <span id="member-type-0"></span>[`type: Literal['tool_call']`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/type)
- <span id="member-id-1"></span>[`id: str | None`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/id)
- <span id="member-name-2"></span>[`name: str`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/name)
- <span id="member-args-3"></span>[`args: dict[str, Any]`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/args)
- <span id="member-index-4"></span>[`index: NotRequired[int | str]`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/index)
- <span id="member-extras-5"></span>[`extras: NotRequired[dict[str, Any]]`](https://reference.langchain.com/python/langchain-core/messages/content/ToolCall/extras)

## 相关指南 {#related-docs}

- [单元测试](https://docs.langchain.com/oss/python/langchain/test/unit-testing)
