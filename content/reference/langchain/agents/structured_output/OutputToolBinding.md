---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding"
title: "OutputToolBinding"
kind: "class"
descriptionZh: "保存通过工具调用生成结构化输出所需的元数据。"
qualifiedName: "langchain.agents.structured_output.OutputToolBinding"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L319"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

保存通过工具调用生成结构化输出所需的元数据。

## 签名 {#signature}

```python
OutputToolBinding(
    self,
    schema: type[SchemaT] | dict[str, Any],
    schema_kind: SchemaKind,
    tool: BaseTool,
)
```

它记录原始模式、模式类别，以及工具调用策略绑定到模型的 LangChain 工具。

## 基类 {#extends}

- `Generic[SchemaT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema: type[SchemaT] | dict[str, Any],
    schema_kind: SchemaKind,
    tool: BaseTool,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `schema` | `type[SchemaT] \| dict[str, Any]` |
| `schema_kind` | `SchemaKind` |
| `tool` | `BaseTool` |

## 属性 {#properties}

- <span id="member-schema-0"></span>[`schema`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/schema)：最初为结构化输出提供的模式，可以是 Pydantic 模型、`dataclass`、`TypedDict` 或 JSON Schema 字典。
- <span id="member-schema_kind-1"></span>[`schema_kind`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/schema_kind)：记录模式的类别，供解析器决定如何构造响应。
- <span id="member-tool-2"></span>[`tool`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/tool)：根据模式创建、用于绑定到模型的 LangChain 工具。

## 方法 {#methods}

- <span id="member-from_schema_spec-0"></span>[`from_schema_spec()`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/from_schema_spec)：根据模式规格创建 `OutputToolBinding` 实例。
- <span id="member-parse-1"></span>[`parse()`](https://reference.langchain.com/python/langchain/agents/structured_output/OutputToolBinding/parse)：按模式解析工具调用参数。
