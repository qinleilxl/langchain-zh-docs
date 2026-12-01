---
source: https://reference.langchain.com/python/langchain-core/messages/tool/ToolCallChunk
title: ToolCallChunk
kind: type
descriptionZh: 模型流式输出中的工具调用片段。
qualifiedName: langchain_core.messages.tool.ToolCallChunk
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/tool.py#L261
version: 1.8.0
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

`ToolCallChunk` 表示流式工具调用的一部分。合并 [`AIMessageChunk`](https://reference.langchain.com/python/langchain-core/messages/ai/AIMessageChunk) 时，只有 `index` 相同且不为 `None` 的工具调用片段才会合并。合并时会拼接各字符串字段。

## 签名 {#signature}

```python
class ToolCallChunk(TypedDict):
    name: str | None
    args: str | None
    id: str | None
    index: int | None
    type: NotRequired[Literal["tool_call_chunk"]]
```

## 示例 {#description}

两个索引为 `0` 的片段合并后，参数从部分字符串拼成 `{"a":1}`。

```python
left_chunks = [ToolCallChunk(name="foo", args='{"a":', index=0)]
right_chunks = [ToolCallChunk(name=None, args="1}", index=0)]

(
    AIMessageChunk(content="", tool_call_chunks=left_chunks)
    + AIMessageChunk(content="", tool_call_chunks=right_chunks)
).tool_call_chunks == [ToolCallChunk(name="foo", args='{"a":1}', index=0)]
```

## 继承关系 {#extends}

- `TypedDict`

## 属性 {#properties}

### `name` {#member-name-0}

工具名称。键声明为必填，值可以为 `None`。

### `args` {#member-args-1}

工具调用的参数，以可解析成 JSON 的字符串表示。流式传输中的单个片段可能不是完整 JSON。键声明为必填，值可以为 `None`。

### `id` {#member-id-2}

工具调用标识符，用于将调用请求与结果关联。键声明为必填，值可以为 `None`。

### `index` {#member-index-3}

工具调用在序列中的索引，用于匹配需合并的片段。键声明为必填，值可以为 `None`。

### `type` {#member-type-4}

可省略；若提供，其值是 `"tool_call_chunk"`，用于区分内容块类型。

## 构造方式 {#constructors}

### `__init__` {#member-__init__-0}

这是 `TypedDict` 类型，运行时值为普通字典。示例沿用上游写法；进行静态类型检查时，要提供签名中未标记为 `NotRequired` 的键。
