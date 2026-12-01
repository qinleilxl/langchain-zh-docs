---
title: ToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ToolCall
descriptionZh: 表示消息内容中调用指定工具的请求。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/ToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L31
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ToolCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示消息内容中调用指定工具的请求。

这个标准内容块带有固定的 `type`、工具名和参数，可选的 `id` 标识调用。不要与 [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCall) 字段接口混淆，两者对判别字段和参数类型的约束不同。

## 签名 {#signature}

```typescript
export interface ToolCall<
  TName extends string = string,
  TArgs = unknown,
> extends BaseContentBlock {
  readonly type: "tool_call";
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

类型：`"tool_call"`。必填，只读。此内容块的类型标记。

## 示例 {#examples}

```typescript
const toolCall: ToolCall = {
    type: "tool_call",
    name: "foo",
    args: { a: 1 },
    callId: "123"
};
```

示例调用名为 `foo` 的工具，并传入参数 `{ a: 1 }`。要设置标准标识符，请使用 `id`；上游示例中的 `callId` 不是此接口声明的标识符字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L31)
