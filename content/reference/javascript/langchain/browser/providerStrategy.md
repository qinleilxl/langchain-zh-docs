---
title: providerStrategy
kind: function
source: https://reference.langchain.com/javascript/langchain/browser/providerStrategy
descriptionZh: "创建结构化输出策略，使用模型提供商原生支持的 JSON Schema。"
status: translated
qualifiedName: "langchain/browser/providerStrategy"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L615
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

创建结构化输出策略，使用模型提供商原生支持的 JSON Schema。

## 签名 {#signature}

```typescript
export function providerStrategy<T extends InteropZodType<unknown>>(
  responseFormat: T | { schema: T; strict?: boolean }
): ProviderStrategy<T extends InteropZodType<infer U> ? U : never>;
export function providerStrategy(
  responseFormat:
    | SerializableSchema
    | { schema: SerializableSchema; strict?: boolean }
): ProviderStrategy<Record<string, unknown>>;
export function providerStrategy(
  responseFormat:
    | JsonSchemaFormat
    | { schema: JsonSchemaFormat; strict?: boolean }
): ProviderStrategy<Record<string, unknown>>;
```

当智能体使用的模型原生支持按 JSON Schema 生成输出时（例如 OpenAI 的 `gpt-4o`、`gpt-4o-mini` 及较新的模型），可以用此函数配置结构化输出。`toolStrategy` 通过函数调用提取结构化输出，而 `providerStrategy` 直接使用提供商的原生功能，能更高效、更可靠地确保输出符合模式。

支持此功能的模型可以直接返回符合给定模式的响应，无需调用工具。如果模型原生支持结构化输出，建议优先使用此策略。

## 相关文档 {#related-docs}

- [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output)

## 参数 {#parameters}

### `responseFormat` {#responseFormat}

必填。要让输出遵循的模式，可以传入 Zod 模式、Standard Schema（例如 Valibot、ArkType 或 TypeBox）、JSON Schema 对象，也可以传入含 `schema` 和可选 `strict` 开关的配置对象。

## 返回值 {#returns}

返回 [`ProviderStrategy`](https://reference.langchain.com/javascript/langchain/index/ProviderStrategy)，可传给 `createAgent` 的 `responseFormat` 参数。

## 示例 {#examples}

### 示例 1 {#example-1}

使用 Zod 定义响应模式。

```typescript
import { providerStrategy, createAgent } from "langchain";
import { z } from "zod";

const agent = createAgent({
  model: "claude-haiku-4-5",
  responseFormat: providerStrategy(
    z.object({
      answer: z.string().describe("The answer to the question"),
      confidence: z.number().min(0).max(1),
    })
  ),
});
```

### 示例 2 {#example-2}

通过设置 `strict: true`，要求输出严格遵循模式。

```typescript
// Using strict mode for stricter schema enforcement
const agent = createAgent({
  model: "claude-haiku-4-5",
  responseFormat: providerStrategy({
    schema: z.object({
      name: z.string(),
      age: z.number(),
    }),
    strict: true
  }),
});
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L615)
