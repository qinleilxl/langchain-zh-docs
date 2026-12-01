---
title: TrimMessagesFields
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/TrimMessagesFields
descriptionZh: 为消息裁剪设置 token 上限、计数方式和保留策略。
status: translated
qualifiedName: "@langchain/core/messages/TrimMessagesFields"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L302
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# TrimMessagesFields

> `@langchain/core/messages` 接口。自 v1.4 起提供。

为消息裁剪设置 token 上限、计数方式和保留策略。

传给 [`trimMessages`](https://reference.langchain.com/javascript/langchain-core/messages/trimMessages)。只有启用 `allowPartial` 才会考虑保留消息的一部分；否则裁剪以整条消息为单位。

## 签名 {#signature}

```typescript
export interface TrimMessagesFields {
  maxTokens: number;
  tokenCounter:
    | ((messages: BaseMessage[]) => number)
    | ((messages: BaseMessage[]) => Promise<number>)
    | BaseLanguageModel;
  strategy?: "first" | "last";
  allowPartial?: boolean;
  endOn?: MessageTypeOrClass | MessageTypeOrClass[];
  startOn?: MessageTypeOrClass | MessageTypeOrClass[];
  includeSystem?: boolean;
  textSplitter?:
    | ((text: string) => string[])
    | ((text: string) => Promise<string[]>)
    | _TextSplitterInterface;
}
```

## 属性 {#properties}

### `allowPartial` {#member-allowPartial-0}

类型：`boolean`。可选。默认 `false`。若预算只够保留某条消息的一部分，`"first"` 策略保留该消息的开头，`"last"` 保留末尾。

### `endOn` {#member-endOn-1}

类型：`MessageTypeOrClass | MessageTypeOrClass[]`。可选。找出最后一条匹配指定类型的消息，并舍弃它之后的消息。`"last"` 策略先做此筛选再裁剪 token，`"first"` 策略在裁剪后做此筛选。

### `includeSystem` {#member-includeSystem-2}

类型：`boolean`。可选。默认 `false`，仅用于 `"last"` 策略；控制是否保留索引为 0 的系统消息。

### `maxTokens` {#member-maxTokens-3}

类型：`number`。必填。裁剪后允许的最大 token 数。

### `startOn` {#member-startOn-4}

类型：`MessageTypeOrClass | MessageTypeOrClass[]`。可选，仅用于 `"last"` 策略。在裁剪 token 后，舍弃首条匹配指定类型的消息之前的内容。若启用了 `includeSystem`，此规则不影响索引为 0 的系统消息。

### `strategy` {#member-strategy-5}

类型：`"first" | "last"`。可选。默认 `"last"`，从消息列表末尾保留不超过预算的内容；`"first"` 则从开头保留。

### `textSplitter` {#member-textSplitter-6}

类型：`((text: string) => string[]) | ((text: string) => Promise<string[]>) | _TextSplitterInterface`。可选。可传入同步或异步拆分函数，或兼容拆分接口的对象；仅在保留部分字符串内容时使用。拆分后须保留分隔符，使各段可以直接拼回原文；默认按换行拆分，参见 [`defaultTextSplitter`](https://reference.langchain.com/javascript/langchain-core/messages/defaultTextSplitter)。

### `tokenCounter` {#member-tokenCounter-7}

类型：`((messages: BaseMessage[]) => number) | ((messages: BaseMessage[]) => Promise<number>) | BaseLanguageModel`。必填。可以是接收消息数组的同步或异步计数函数，也可以是语言模型；传模型时使用其 `getNumTokens()`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L302)
