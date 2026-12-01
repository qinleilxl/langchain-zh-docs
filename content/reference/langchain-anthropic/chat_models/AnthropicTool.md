---
source: "https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool"
title: "AnthropicTool"
kind: "class"
descriptionZh: "Anthropic 自定义工具的定义。"
status: "translated"
qualifiedName: "langchain_anthropic.chat_models.AnthropicTool"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/chat_models.py#L142"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

Anthropic 自定义工具的定义。

自定义工具通过 `name` 和 `input_schema` 定义接口。使用 `convert_to_anthropic_tool`，可以将 LangChain 支持的工具格式（函数、Pydantic 模型和 `BaseTool` 对象）转换成这种定义。


## 签名 {#signature}


~~~python
AnthropicTool()
~~~


## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}


~~~python
__init__(
    name: str,
    input_schema: dict[str, Any],
    description: NotRequired[str],
    strict: NotRequired[bool],
    cache_control: NotRequired[dict[str, str]],
    defer_loading: NotRequired[bool],
    input_examples: NotRequired[list[dict[str, Any]]],
    allowed_callers: NotRequired[list[str]],
)
~~~

| 名称 | 类型 |
|---|---|
| `name` | `str` |
| `input_schema` | `dict[str, Any]` |
| `description` | `NotRequired[str]` |
| `strict` | `NotRequired[bool]` |
| `cache_control` | `NotRequired[dict[str, str]]` |
| `defer_loading` | `NotRequired[bool]` |
| `input_examples` | `NotRequired[list[dict[str, Any]]]` |
| `allowed_callers` | `NotRequired[list[str]]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name: str`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/name)
- <span id="member-input_schema-1"></span>[`input_schema: dict[str, Any]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/input_schema)
- <span id="member-description-2"></span>[`description: NotRequired[str]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/description)
- <span id="member-strict-3"></span>[`strict: NotRequired[bool]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/strict)
- <span id="member-cache_control-4"></span>[`cache_control: NotRequired[dict[str, str]]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/cache_control)
- <span id="member-defer_loading-5"></span>[`defer_loading: NotRequired[bool]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/defer_loading)
- <span id="member-input_examples-6"></span>[`input_examples: NotRequired[list[dict[str, Any]]]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/input_examples)
- <span id="member-allowed_callers-7"></span>[`allowed_callers: NotRequired[list[str]]`](https://reference.langchain.com/python/langchain-anthropic/chat_models/AnthropicTool/allowed_callers)
