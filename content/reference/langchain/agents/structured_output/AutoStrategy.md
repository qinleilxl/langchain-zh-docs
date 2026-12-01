---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/AutoStrategy"
title: "AutoStrategy"
kind: "class"
descriptionZh: "根据聊天模型的能力自动选择结构化输出策略。"
qualifiedName: "langchain.agents.structured_output.AutoStrategy"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L459"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

根据聊天模型的能力自动选择结构化输出策略。

## 签名 {#signature}

```python
AutoStrategy(
    self,
    schema: type[SchemaT] | dict[str, Any],
)
```

模型支持原生结构化输出时，智能体使用 [`ProviderStrategy`](/reference/python/langchain/agents/structured_output/ProviderStrategy/)；否则使用 [`ToolStrategy`](/reference/python/langchain/agents/structured_output/ToolStrategy/)。

## 基类 {#extends}

- `Generic[SchemaT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema: type[SchemaT] | dict[str, Any],
) -> None
```

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `schema` | `type[SchemaT] \| dict[str, Any]` | 传给自动选定的策略的响应模式。 |

## 属性 {#properties}

- <span id="member-schema-0"></span>`schema: type[SchemaT] | dict[str, Any]`：自动模式使用的响应模式。
