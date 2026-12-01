---
title: createContentParser
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createContentParser
descriptionZh: "根据模式创建处理模型文本内容的输出解析器。"
status: translated
qualifiedName: "@langchain/core/language_models/structured_output/createContentParser"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L30
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# createContentParser

> `@langchain/core/language_models/structured_output` 中的函数。自 v1.4 起提供。

根据模式创建相应的内容输出解析器。适用于使用 `jsonMode` 或 `jsonSchema`、由大语言模型返回 JSON 文本的情况。

- Zod 模式 → `StructuredOutputParser`（用 Zod 验证）
- Standard Schema 模式 → `StandardSchemaOutputParser`（用 Standard Schema 验证）
- 普通 JSON Schema → `JsonOutputParser`（不验证）

## 签名 {#signature}

```typescript
createContentParser<
  RunOutput extends Record<string, any> = Record<string, any>
>(
  schema: Record<string, any> | InteropZodType<RunOutput> | SerializableSchema<RunOutput>
): BaseOutputParser<RunOutput>
```

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`BaseOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseOutputParser)。

## 参数 {#parameters}

### `schema` {#schema}

类型：`Record<string, any> | InteropZodType<RunOutput> | SerializableSchema<RunOutput>`。必填。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)、[`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema)。

## 返回值 {#returns}

`BaseOutputParser<RunOutput>`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L30)
