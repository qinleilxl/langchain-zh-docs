---
title: InvalidToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/InvalidToolCall
descriptionZh: 保存未能解析或处理的工具调用及其错误信息。
status: translated
qualifiedName: "@langchain/core/messages/tool/InvalidToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L313
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# InvalidToolCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

保存未能解析或处理的工具调用及其错误信息。

可通过 [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields) 的 `invalid_tool_calls` 检查这些调用。它保留可用的原始信息，所有字段都可省略。

## 签名 {#signature}

```typescript
export interface InvalidToolCall<TName extends string = string> {
  readonly type?: "invalid_tool_call";
  id?: string;
  name?: TName;
  args?: string;
  error?: string;
  index?: string | number;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`string`。可选。原始工具调用参数，未必是有效 JSON。

### `error` {#member-error-1}

类型：`string`。可选。与失败调用关联的错误说明。

### `id` {#member-id-2}

类型：`string`。可选。工具调用 ID。

### `index` {#member-index-3}

类型：`string | number`。可选。该块在聚合响应中的索引。

### `name` {#member-name-4}

类型：`TName`。可选。原本要调用的工具名称。

### `type` {#member-type-5}

类型：`"invalid_tool_call"`。可选，只读。无效工具调用的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L313)
