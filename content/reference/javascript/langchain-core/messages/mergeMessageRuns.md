---
title: mergeMessageRuns
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/mergeMessageRuns
descriptionZh: 合并连续出现的同类型消息。
status: translated
qualifiedName: "@langchain/core/messages/mergeMessageRuns"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L252
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# mergeMessageRuns

> `@langchain/core/messages` 函数。自 v1.4 起提供。

将连续出现的同类型消息合并为一条消息。不合并 `ToolMessage`，因为每条工具消息都对应独立的工具调用 ID。两条消息的内容都是字符串时，用换行符连接；至少一条消息的内容是内容块数组时，合并结果为内容块数组。

## 签名 {#signature}

```typescript
export function mergeMessageRuns(): Runnable<BaseMessage[], BaseMessage[]>;

export function mergeMessageRuns(messages: BaseMessage[]): BaseMessage[];
```

## 参数 {#parameters}

### `messages` {#messages}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)[]。要直接合并的消息数组。

## 返回值 {#returns}

传入消息数组时，直接返回合并后的 `BaseMessage[]`。不传参数时，返回一个 `Runnable`，其实现为 `RunnableLambda`。

## 示例 {#examples}

```typescript
import { mergeMessageRuns, AIMessage, HumanMessage, SystemMessage, ToolCall } from "@langchain/core/messages";

const messages = [
  new SystemMessage("you're a good assistant."),
  new HumanMessage({ content: "what's your favorite color", id: "foo" }),
  new HumanMessage({ content: "wait your favorite food", id: "bar" }),
  new AIMessage({
    content: "my favorite colo",
    tool_calls: [{ name: "blah_tool", args: { x: 2 }, id: "123" }],
    id: "baz",
  }),
  new AIMessage({
    content: [{ type: "text", text: "my favorite dish is lasagna" }],
    tool_calls: [{ name: "blah_tool", args: { x: -10 }, id: "456" }],
    id: "blur",
  }),
];

mergeMessageRuns(messages);
```

按当前实现，两个字符串之间含有换行符。合并结果：

```typescript
[
  new SystemMessage("you're a good assistant."),
  new HumanMessage({
    content: "what's your favorite color\nwait your favorite food",
    id: "foo",
  }),
  new AIMessage({
    content: [
      { type: "text", text: "my favorite colo" },
      { type: "text", text: "my favorite dish is lasagna" },
    ],
    tool_calls: [
      { name: "blah_tool", args: { x: 2 }, id: "123" },
      { name: "blah_tool", args: { x: -10 }, id: "456" },
    ],
    id: "baz",
  }),
]
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L252)
