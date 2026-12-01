---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding"
title: "ProviderStrategyBinding"
kind: "class"
descriptionZh: "保存处理提供商原生结构化输出所需的元数据。"
qualifiedName: "langchain.agents.structured_output.ProviderStrategyBinding"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L374"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

保存处理提供商原生结构化输出所需的元数据。

## 签名 {#signature}

```python
ProviderStrategyBinding(
    self,
    schema: type[SchemaT] | dict[str, Any],
    schema_kind: SchemaKind,
)
```

它记录原始模式和模式类别，并负责把模型消息中的 JSON 解析为结构化响应。

## 基类 {#extends}

- `Generic[SchemaT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema: type[SchemaT] | dict[str, Any],
    schema_kind: SchemaKind,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `schema` | `type[SchemaT] \| dict[str, Any]` |
| `schema_kind` | `SchemaKind` |

## 属性 {#properties}

- <span id="member-schema-0"></span>[`schema`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/schema)：最初为结构化输出提供的模式，可以是 Pydantic 模型、`dataclass`、`TypedDict` 或 JSON Schema 字典。
- <span id="member-schema_kind-1"></span>[`schema_kind`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/schema_kind)：记录模式的类别，供解析器决定如何构造响应。

## 方法 {#methods}

- <span id="member-from_schema_spec-0"></span>[`from_schema_spec()`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/from_schema_spec)：根据模式规格创建 `ProviderStrategyBinding` 实例。
- <span id="member-parse-1"></span>[`parse()`](https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategyBinding/parse)：按模式解析模型消息中的结构化输出。
