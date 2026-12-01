---
title: ServerToolCallResult
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCallResult
descriptionZh: 记录服务端工具调用的输出和执行状态。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/ServerToolCallResult"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L132
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ServerToolCallResult

> `@langchain/core/messages` 接口。自 v1.4 起提供。

记录服务端工具调用的输出和执行状态。

用 `toolCallId` 关联对应的 [`ContentBlock.Tools.ServerToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCall)，而 `id` 标识结果块本身。

## 签名 {#signature}

```typescript
export interface ServerToolCallResult<
  TOutput = Record<string, unknown>,
> extends BaseContentBlock {
  readonly type: "server_tool_call_result";
  toolCallId: string;
  status: "success" | "error";
  output: TOutput;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `output` {#member-output-1}

类型：`TOutput`。必填。工具输出，默认类型为 `Record<string, unknown>`。

### `status` {#member-status-2}

类型：`"success" | "error"`。必填。工具执行成功或失败的状态。

### `toolCallId` {#member-toolCallId-3}

类型：`string`。必填。此结果所对应工具调用的唯一标识符。

### `type` {#member-type-4}

类型：`"server_tool_call_result"`。必填，只读。此内容块的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L132)
