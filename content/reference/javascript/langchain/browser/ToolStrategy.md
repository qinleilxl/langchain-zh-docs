---
title: ToolStrategy
kind: class
source: https://reference.langchain.com/javascript/langchain/browser/ToolStrategy
descriptionZh: "保存结构化输出所用工具的元数据，以便处理模型通过工具调用生成的响应。"
status: translated
qualifiedName: "langchain/browser/ToolStrategy"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L54
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

保存结构化输出所用工具的元数据，以便处理模型通过工具调用生成的响应。

## 签名 {#signature}

```typescript
export class ToolStrategy<_T = unknown>
```

保存用于跟踪结构化输出工具的元数据。处理通过工具调用生成的结构化响应所需的信息都在这里，包括原始模式、模式的类型以及工具策略所用的具体工具实现。

## 属性 {#properties}

### `options` {#member-options-0}

类型：`ToolStrategyOptions`。可选。

用于配置工具输出的选项。

### `schema` {#member-schema-1}

类型：`Record<string, unknown>`。

结构化输出所用的原始 JSON Schema。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `tool` {#member-tool-2}

类型：`{ type: "function"; function: FunctionDefinition }`。

用于解析工具调用参数的工具定义。

### `name` {#member-name-3}

类型：`string`。

工具名称，取自 `tool.function.name`。

## 方法 {#methods}

### [`parse`](https://reference.langchain.com/javascript/langchain/browser/ToolStrategy/parse) {#member-parse-0}

```typescript
parse(toolArgs: Record<string, unknown>): Record<string, unknown>
```

依据模式解析工具调用参数。参数不符合模式时会抛出 [`StructuredOutputParsingError`](https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError)。

### [`fromSchema`](https://reference.langchain.com/javascript/langchain/browser/ToolStrategy/fromSchema) {#member-fromSchema-1}

返回类型：`ToolStrategy<S extends InteropZodType<infer U> ? U : unknown>`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L54)
