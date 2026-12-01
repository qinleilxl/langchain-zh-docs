---
title: ToolCallChunk
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/ToolCallChunk
descriptionZh: 表示流式响应中尚未完整的工具调用内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/ToolCallChunk"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L50
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ToolCallChunk

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示流式响应中尚未完整的工具调用内容块。

流式工具调用可以拆成多个块。名称与参数都可省略，用 `index` 识别块在汇总响应中的位置。

## 签名 {#signature}

```typescript
export interface ToolCallChunk<
  TName extends string = string,
> extends BaseContentBlock {
  readonly type: "tool_call_chunk";
  name?: TName;
  args?: string;
  index?: string | number;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`string`。可选。工具调用参数的字符串片段。

### `id` {#member-id-1}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `name` {#member-name-3}

类型：`TName`。可选。此分块带有的工具名称。

### `type` {#member-type-4}

类型：`"tool_call_chunk"`。必填，只读。此内容块的类型标记。

### `index` {#member-index-2}

类型：`string | number`。可选。块在汇总响应中的索引，供流式输出时拼接分块使用。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L50)
