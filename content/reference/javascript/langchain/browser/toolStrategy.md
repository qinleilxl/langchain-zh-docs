---
title: toolStrategy
kind: function
source: https://reference.langchain.com/javascript/langchain/browser/toolStrategy
descriptionZh: "创建结构化输出策略，通过工具调用生成符合模式的响应。"
status: translated
qualifiedName: "langchain/browser/toolStrategy"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L478
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

创建结构化输出策略，通过工具调用生成符合模式的响应。

## 签名 {#signature}

```typescript
export function toolStrategy<T extends InteropZodType<any>>(
  responseFormat: T,
  options?: ToolStrategyOptions
): TypedToolStrategy<T extends InteropZodType<infer U> ? U : never>;
export function toolStrategy<T extends readonly InteropZodType<any>[]>(
  responseFormat: T,
  options?: ToolStrategyOptions
): TypedToolStrategy<
  { [K in keyof T]: T[K] extends InteropZodType<infer U> ? U : never }[number]
>;
export function toolStrategy(
  responseFormat: SerializableSchema,
  options?: ToolStrategyOptions
): TypedToolStrategy<Record<string, unknown>>;
export function toolStrategy(
  responseFormat: SerializableSchema[],
  options?: ToolStrategyOptions
): TypedToolStrategy<Record<string, unknown>>;
export function toolStrategy(
  responseFormat: JsonSchemaFormat,
  options?: ToolStrategyOptions
): TypedToolStrategy<Record<string, unknown>>;
export function toolStrategy(
  responseFormat: JsonSchemaFormat[],
  options?: ToolStrategyOptions
): TypedToolStrategy<Record<string, unknown>>;
```

创建结构化输出策略，通过函数调用生成符合模式的响应。

此函数将模式转换为可供模型调用的工具。`providerStrategy` 依赖模型原生支持 JSON Schema，而 `toolStrategy` 适用于任何支持函数调用的模型，因此兼容更多提供商和模型版本。

模型调用工具时，会传入符合模式的参数。智能体随后从工具调用中提取并验证结构化输出。如果模型不原生支持按 JSON Schema 生成输出，智能体会自动采用这种方式。

## 相关文档 {#related-docs}

- [CopilotKit](https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/copilotkit)
- [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-v1)

## 参数 {#parameters}

### `responseFormat` {#responseFormat}

必填。要让输出遵循的模式。支持 Zod 模式、Standard Schema（例如 Valibot、ArkType 或 TypeBox）和 JSON Schema 对象，也支持由这些模式组成的数组。

### `options` {#options}

类型：`ToolStrategyOptions`。可选。可设置以下选项：

- `handleError`：当模型调用了多个结构化输出工具，或输出不符合模式时，控制错误处理方式。默认为 `true`（自动重试）；设为 `false` 时抛出错误；传入字符串可指定重试消息；也可以传入函数自定义处理方式。
- `toolMessageContent`：通过工具调用生成结构化输出时，写入对话历史的自定义消息内容。

## 返回值 {#returns}

返回 [`TypedToolStrategy`](https://reference.langchain.com/javascript/langchain/index/TypedToolStrategy)，可传给 `createAgent` 的 `responseFormat` 参数。

## 示例 {#examples}

### 示例 1 {#example-1}

为智能体提供一个输出模式。

```typescript
import { toolStrategy, createAgent } from "langchain";
import { z } from "zod";

const agent = createAgent({
  model: "claude-haiku-4-5",
  responseFormat: toolStrategy(
    z.object({
      answer: z.string(),
      confidence: z.number().min(0).max(1),
    })
  ),
});
```

### 示例 2 {#example-2}

提供多个模式，由模型选择其中一个。

```typescript
// Multiple schemas - model can choose which one to use
const agent = createAgent({
  model: "claude-haiku-4-5",
  responseFormat: toolStrategy([
    z.object({ name: z.string(), age: z.number() }),
    z.object({ email: z.string(), phone: z.string() }),
  ]),
});
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L478)
