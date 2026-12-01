---
title: ServerToolCallChunk
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCallChunk
descriptionZh: 表示服务端工具调用在流式响应中的部分内容。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/ServerToolCallChunk"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L115
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ServerToolCallChunk

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示服务端工具调用在流式响应中的部分内容。

只保存当前已收到的名称或参数片段，与完整的 [`ContentBlock.Tools.ServerToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCall) 区分。

## 签名 {#signature}

```typescript
export interface ServerToolCallChunk<
  TName extends string = string,
> extends BaseContentBlock {
  readonly type: "server_tool_call_chunk";
  name?: TName;
  args?: string;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`string`。可选。工具调用参数的字符串片段。

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `name` {#member-name-2}

类型：`TName`。可选。此分块带有的工具名称。

### `type` {#member-type-3}

类型：`"server_tool_call_chunk"`。必填，只读。此内容块的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L115)
