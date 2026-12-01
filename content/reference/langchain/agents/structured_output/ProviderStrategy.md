---
source: "https://reference.langchain.com/python/langchain/agents/structured_output/ProviderStrategy"
title: "ProviderStrategy"
kind: "class"
descriptionZh: "使用模型提供商原生的结构化输出能力。"
qualifiedName: "langchain.agents.structured_output.ProviderStrategy"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/structured_output.py#L272"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

使用模型提供商原生的结构化输出能力。

## 签名 {#signature}

```python
ProviderStrategy(
    self,
    schema: type[SchemaT] | dict[str, Any],
    *,
    strict: bool | None = None,
)
```

支持该功能的模型会按指定的响应模式生成结构化输出。

## 参数 {#parameters}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="schema"></span>`schema` | `type[SchemaT] \| dict[str, Any]` | 是 | 由模型提供商通过原生结构化输出功能应用的响应模式。 |
| <span id="strict"></span>`strict` | `bool \| None` | 否 | 是否要求提供商严格执行此模式。默认值为 `None`。具体支持情况因模型和提供商而异。 |

## 基类 {#extends}

- `Generic[SchemaT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    schema: type[SchemaT] | dict[str, Any],
    *,
    strict: bool | None = None,
) -> None
```

| 参数 | 类型 |
| --- | --- |
| `schema` | `type[SchemaT] \| dict[str, Any]` |
| `strict` | `bool \| None` |

## 属性 {#properties}

- <span id="member-schema-0"></span>`schema: type[SchemaT] | dict[str, Any]`：原生结构化输出使用的响应模式。
- <span id="member-schema_spec-1"></span>`schema_spec: _SchemaSpec[SchemaT]`：原生结构化输出的模式规格，包含模式名称、JSON Schema 和严格校验设置。

## 方法 {#methods}

### `to_model_kwargs()` {#member-to_model_kwargs-0}

将策略转换成可绑定到模型的关键字参数，以要求模型返回结构化输出。

```python
to_model_kwargs(
    self,
) -> dict[str, Any]
```

返回 `dict[str, Any]`，包含要绑定到模型的关键字参数。

## 相关文档 {#related-docs}

- [CopilotKit](/docs/frontend/integrations/copilotkit/)
- [ChatAnthropic 集成](/sections/integrations/chat/anthropic/)
- [ChatOpenAI 集成](/sections/integrations/chat/openai/)
- [ChatOpenRouter 集成](/sections/integrations/chat/openrouter/)
- [LangChain v1 迁移指南（英文）](https://docs.langchain.com/oss/python/migrate/langchain-v1)
