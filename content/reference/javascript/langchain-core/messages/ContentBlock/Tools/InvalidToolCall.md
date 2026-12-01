---
title: InvalidToolCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/InvalidToolCall
descriptionZh: 保存不能解析为标准调用的工具请求及错误信息。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/InvalidToolCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L72
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# InvalidToolCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

保存不能解析为标准调用的工具请求及错误信息。

模型返回的调用无效时，可以保留工具名、原始参数和失败原因，供调用方检查。

## 签名 {#signature}

```typescript
export interface InvalidToolCall<
  TName extends string = string,
> extends BaseContentBlock {
  readonly type: "invalid_tool_call";
  name?: TName;
  args?: string;
  error?: string;
  index?: string | number;
}
```

## 属性 {#properties}

### `args` {#member-args-0}

类型：`string`。可选。原始工具参数，可能不是有效 JSON。

### `id` {#member-id-2}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `name` {#member-name-4}

类型：`TName`。可选。原本请求调用的工具名称。

### `type` {#member-type-5}

类型：`"invalid_tool_call"`。必填，只读。此内容块的类型标记。

### `index` {#member-index-3}

类型：`string | number`。可选。块在汇总响应中的索引，供流式输出时拼接分块使用。

### `error` {#member-error-1}

类型：`string`。可选。与无效调用相关的错误说明。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L72)
