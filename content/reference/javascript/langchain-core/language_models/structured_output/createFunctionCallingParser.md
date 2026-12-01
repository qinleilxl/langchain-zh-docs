---
title: createFunctionCallingParser
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/structured_output/createFunctionCallingParser
descriptionZh: "根据模式创建处理模型工具调用的输出解析器。"
status: translated
qualifiedName: "@langchain/core/language_models/structured_output/createFunctionCallingParser"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L67
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# createFunctionCallingParser

> `@langchain/core/language_models/structured_output` 中的函数。自 v1.4 起提供。

根据模式创建相应的工具调用输出解析器。适用于使用函数调用或工具调用、由大语言模型返回结构化工具调用的情况。

- Zod 模式 → 使用 Zod 验证的解析器
- Standard Schema 模式 → 使用 Standard Schema 验证的解析器
- 普通 JSON Schema → 不验证的解析器

## 签名 {#signature}

```typescript
createFunctionCallingParser<
  RunOutput extends Record<string, any> = Record<string, any>
>(
  schema: Record<string, any> | InteropZodType<RunOutput> | SerializableSchema<RunOutput>,
  keyName: string,
  ParserClass: FunctionCallingParserConstructor<RunOutput>
): BaseLLMOutputParser<RunOutput>
```

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`BaseLLMOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/BaseLLMOutputParser)。

## 参数 {#parameters}

### `schema` {#schema}

类型：`Record<string, any> | InteropZodType<RunOutput> | SerializableSchema<RunOutput>`。必填。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)、[`SerializableSchema`](https://reference.langchain.com/javascript/langchain-core/utils/standard_schema/SerializableSchema)。

### `keyName` {#keyName}

类型：`string`。必填。

### `ParserClass` {#ParserClass}

类型：`FunctionCallingParserConstructor<RunOutput>`。可选。

## 返回值 {#returns}

`BaseLLMOutputParser<RunOutput>`。

固定版本的源码用 `?` 标记可选参数 `ParserClass`；上面的签名保留官方页面的显示形式。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/structured_output.ts#L67)
