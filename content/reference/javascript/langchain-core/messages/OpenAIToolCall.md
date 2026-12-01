---
title: OpenAIToolCall
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/OpenAIToolCall
descriptionZh: 表示 OpenAI 旧式工具调用的原始结构。
status: translated
qualifiedName: "@langchain/core/messages/OpenAIToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L414
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# OpenAIToolCall

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示 OpenAI 旧式工具调用的原始结构。

此类型把调用的函数和 JSON 参数放在 [`FunctionCall`](https://reference.langchain.com/javascript/langchain-core/messages/FunctionCall) 对象中，与消息上的标准化工具调用结构不同。

## 签名 {#signature}

```typescript
export type OpenAIToolCall = {
  id: string;
  function: FunctionCall;
  type: "function";
  index?: number;
};
```

## 属性 {#properties}

### `function` {#member-function-0}

类型：`FunctionCall`。必填。模型调用的函数及其 JSON 参数。

### `id` {#member-id-1}

类型：`string`。必填。工具调用的 ID。

### `index` {#member-index-2}

类型：`number`。可选。调用在列表或流中的索引。

### `type` {#member-type-3}

类型：`"function"`。必填。此格式只支持值 `"function"`。

## 弃用说明 {#deprecated}

此类型已弃用。请使用 [`AIMessage`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessage) 的顶层 `tool_calls` 字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L414)
