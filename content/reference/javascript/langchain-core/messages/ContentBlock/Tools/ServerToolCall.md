---
title: ServerToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCall
descriptionZh: 表示由模型服务端执行的工具调用。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/ServerToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L97
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ServerToolCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示由模型服务端执行的工具调用。

服务端工具调用由提供商执行。相关输出可通过 [`ContentBlock.Tools.ServerToolCallResult`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ServerToolCallResult) 内容块表示。

## 签名 {#signature}

```typescript
export interface ServerToolCall<
  TName extends string = string,
  TArgs = unknown,
> extends BaseContentBlock {
  readonly type: "server_tool_call";
  name: TName;
  args: TArgs;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`TArgs`。必填。要传给工具的参数。

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `name` {#member-name-2}

类型：`TName`。必填。要调用的工具名称。

### `type` {#member-type-3}

类型：`"server_tool_call"`。必填，只读。此内容块的类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L97)
