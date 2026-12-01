---
title: ProviderStrategy
kind: class
source: https://reference.langchain.com/javascript/langchain/browser/ProviderStrategy
descriptionZh: "将 JSON Schema 交给支持结构化输出的模型提供商，并解析模型的响应。"
status: translated
qualifiedName: "langchain/browser/ProviderStrategy"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L164
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

将 JSON Schema 交给支持结构化输出的模型提供商，并解析模型的响应。

## 签名 {#signature}

```typescript
export class ProviderStrategy<T = unknown>
```

此类保存提供商原生结构化输出所用的 JSON Schema 和严格模式设置，并按模式解析模型的响应。

## 属性 {#properties}

### `schema` {#member-schema-0}

类型：`Record<string, unknown>`。

提供商策略使用的模式。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

### `strict` {#member-strict-1}

类型：`boolean`。

是否为提供商策略启用严格模式。

## 方法 {#methods}

### [`parse`](https://reference.langchain.com/javascript/langchain/browser/ProviderStrategy/parse) {#member-parse-0}

```typescript
parse(response: AIMessage)
```

返回类型：`any`。

从模型响应中读取文本，按 JSON 解析并依据模式验证。如果无法解析或验证失败，则返回 `undefined`。

### [`fromSchema`](https://reference.langchain.com/javascript/langchain/browser/ProviderStrategy/fromSchema) {#member-fromSchema-1}

返回类型：`ProviderStrategy<T>`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L164)
