---
title: ToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall
descriptionZh: 表示模型请求执行的一次工具调用。
status: translated
qualifiedName: "@langchain/core/messages/tool/ToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L228
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ToolCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示模型请求执行的一次工具调用。

`TName` 和 `TArgs` 可分别约束工具名称和参数对象。模型可在 [`AIMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/AIMessageFields) 的 `tool_calls` 中返回这些调用。

## 签名 {#signature}

```typescript
export interface ToolCall<
  TName extends string = string,
  TArgs extends Record<string, any> = Record<string, any>,
> {
  readonly type?: "tool_call";
  id?: string;
  name: TName;
  args: TArgs;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`TArgs`。必填。要传给工具的参数对象。

### `id` {#member-id-1}

类型：`string`。可选。工具调用标识符，可用于关联工具输出。

### `name` {#member-name-2}

类型：`TName`。必填。要调用的工具名称。

### `type` {#member-type-3}

类型：`"tool_call"`。可选，只读。工具调用的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L228)
