---
title: trimMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/trimMessages
descriptionZh: 按 token 上限裁剪消息。
status: translated
qualifiedName: "@langchain/core/messages/trimMessages"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L619
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# trimMessages

> `@langchain/core/messages` 函数。自 v1.4 起提供。

按指定的 token 上限裁剪消息。可以从消息序列的开头或末尾保留内容，也可以指定结果的起止消息类型，以及是否保留某条消息的一部分。

## 签名 {#signature}

```typescript
export function trimMessages(
  options: TrimMessagesFields
): Runnable<BaseMessage[], BaseMessage[]>;

export function trimMessages(
  messages: BaseMessage[],
  options: TrimMessagesFields
): Promise<BaseMessage[]>;
```

## 相关指南 {#related-docs}

- [LangGraph 的记忆](https://docs.langchain.com/oss/javascript/langgraph/add-memory)
- [LangChain 的短期记忆](https://docs.langchain.com/oss/javascript/langchain/short-term-memory)

## 参数 {#parameters}

### `options` {#options}

类型：[`TrimMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/TrimMessagesFields)。必填。主要选项：

- `maxTokens`：结果的 token 上限，包含上限值。
- `tokenCounter`：同步或异步计数函数，接收消息数组。也可以传入 `BaseLanguageModel`，此时会对每条消息的 `content` 调用 `getNumTokens()`，再将结果相加。
- `strategy`：`"first"` 从开头保留消息，`"last"` 从末尾保留消息。默认为 `"last"`。
- `allowPartial`：是否尝试保留超出预算的边界消息的一部分，默认为 `false`。可按内容块裁剪；需要拆分文本时，使用 `textSplitter`。
- `endOn`：在最后一条匹配指定类型的消息处结束。`"last"` 在按 token 上限裁剪之前应用此选项，`"first"` 则在裁剪之后应用。
- `startOn`：仅用于 `"last"`，在按 token 上限裁剪后丢弃首条匹配消息之前的内容。如果保留了位于首位的系统消息，该系统消息不受此约束。
- `includeSystem`：仅用于 `"last"`。如果参与裁剪的消息序列以系统消息开头，将该消息纳入裁剪预算。默认为 `false`。
- `textSplitter`：拆分文本的函数（支持同步或异步），或带有 `splitText()` 方法的对象。默认为按换行符拆分并保留换行符。自定义拆分器也应保留分隔符，以便将片段直接拼回原文。

### `messages` {#messages}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)[]。要直接裁剪的消息数组。

## 返回值 {#returns}

传入消息数组和选项时，返回 `Promise<BaseMessage[]>`。只传选项时，返回一个 `Runnable`，调用它时再传入消息数组。

## 错误 {#throws}

直接传入消息数组但未提供选项、策略无法识别，或在 `strategy: "first"` 时指定了 `startOn` 或启用了 `includeSystem`，都会报错。

## 示例 {#examples}

以下示例使用同一组消息和一个简化的 token 计数函数。

```typescript
import { trimMessages, AIMessage, BaseMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";

const messages = [
  new SystemMessage("This is a 4 token text. The full message is 10 tokens."),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "first",
  }),
  new AIMessage({
    content: [
      { type: "text", text: "This is the FIRST 4 token block." },
      { type: "text", text: "This is the SECOND 4 token block." },
    ],
    id: "second",
  }),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "third",
  }),
  new AIMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "fourth",
  }),
];

function dummyTokenCounter(messages: BaseMessage[]): number {
  // 每条消息的开头和结尾各计 3 个 token。
  // 如果内容计 4 个 token，整条消息就计 3 + 4 + 3 = 10 个 token。

  const defaultContentLen = 4;
  const defaultMsgPrefixLen = 3;
  const defaultMsgSuffixLen = 3;

  let count = 0;
  for (const msg of messages) {
    if (typeof msg.content === "string") {
      count += defaultMsgPrefixLen + defaultContentLen + defaultMsgSuffixLen;
    }
    if (Array.isArray(msg.content)) {
      count +=
        defaultMsgPrefixLen +
        msg.content.length * defaultContentLen +
        defaultMsgSuffixLen;
    }
  }
  return count;
}
```

从开头保留最多 30 个 token，不保留被截断的消息。

```typescript
await trimMessages(messages, {
  maxTokens: 30,
  tokenCounter: dummyTokenCounter,
  strategy: "first",
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "first",
  }),
]
```

从开头保留最多 30 个 token，可以保留被截断的消息的一部分。

```typescript
await trimMessages(messages, {
  maxTokens: 30,
  tokenCounter: dummyTokenCounter,
  strategy: "first",
  allowPartial: true,
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "first",
  }),
  new AIMessage({
    content: [{ type: "text", text: "This is the FIRST 4 token block." }],
    id: "second",
  }),
]
```

从开头保留最多 30 个 token，允许部分消息，并以 `HumanMessage` 结尾。

```typescript
await trimMessages(messages, {
  maxTokens: 30,
  tokenCounter: dummyTokenCounter,
  strategy: "first",
  allowPartial: true,
  endOn: "human",
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "first",
  }),
]
```

从末尾保留最多 30 个 token，计入开头的系统消息，不保留被截断的消息。

```typescript
await trimMessages(messages, {
  maxTokens: 30,
  includeSystem: true,
  tokenCounter: dummyTokenCounter,
  strategy: "last",
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "third",
  }),
  new AIMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "fourth",
  }),
]
```

从末尾保留最多 40 个 token，计入系统消息，允许部分消息。

```typescript
await trimMessages(messages, {
  maxTokens: 40,
  tokenCounter: dummyTokenCounter,
  strategy: "last",
  allowPartial: true,
  includeSystem: true,
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new AIMessage({
    content: [{ type: "text", text: "This is the FIRST 4 token block." }],
    id: "second",
  }),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "third",
  }),
  new AIMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "fourth",
  }),
]
```

从末尾保留最多 30 个 token，计入系统消息，允许部分消息，并以 `HumanMessage` 结尾。

```typescript
await trimMessages(messages, {
  maxTokens: 30,
  tokenCounter: dummyTokenCounter,
  strategy: "last",
  endOn: "human",
  includeSystem: true,
  allowPartial: true,
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new AIMessage({
    content: [{ type: "text", text: "This is the FIRST 4 token block." }],
    id: "second",
  }),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "third",
  }),
]
```

从末尾保留最多 40 个 token，计入系统消息，允许部分消息，并让其余消息从 `HumanMessage` 开始。

```typescript
await trimMessages(messages, {
  maxTokens: 40,
  tokenCounter: dummyTokenCounter,
  strategy: "last",
  includeSystem: true,
  allowPartial: true,
  startOn: "human",
});
```

输出：

```typescript
[
  new SystemMessage(
    "This is a 4 token text. The full message is 10 tokens."
  ),
  new HumanMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "third",
  }),
  new AIMessage({
    content: "This is a 4 token text. The full message is 10 tokens.",
    id: "fourth",
  }),
]
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L619)
