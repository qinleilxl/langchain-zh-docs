---
title: filterMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/filterMessages
descriptionZh: 按消息的名称、类型或 ID 筛选消息。
status: translated
qualifiedName: "@langchain/core/messages/filterMessages"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L132
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# filterMessages

> `@langchain/core/messages` 函数。自 v1.4 起提供。

按消息的名称、类型或 ID 筛选消息。筛选时先检查排除条件：只要命中一项，就跳过该消息。配置了纳入条件时，消息至少要满足其中一项；没有配置任何纳入条件时，则保留未被排除的消息。结果保持输入顺序。

## 签名 {#signature}

```typescript
export function filterMessages(
  options?: FilterMessagesFields
): Runnable<BaseMessage[], BaseMessage[]>;

export function filterMessages(
  messages: BaseMessage[],
  options?: FilterMessagesFields
): BaseMessage[];
```

## 参数 {#parameters}

### `options` {#options}

类型：[`FilterMessagesFields`](https://reference.langchain.com/javascript/langchain-core/messages/FilterMessagesFields)。可选。通过 `includeNames`、`includeTypes`、`includeIds` 指定纳入条件，通过 `excludeNames`、`excludeTypes`、`excludeIds` 指定排除条件。类型可以用 `"system"` 等字符串或 `SystemMessage` 等消息类指定。传了消息数组时，配置作为第二个参数传入。

### `messages` {#messages}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)[]。要直接筛选的消息数组。

## 返回值 {#returns}

传入消息数组时，直接返回筛选后的 `BaseMessage[]`。只传筛选选项或不传参数时，返回一个 `Runnable`，其实现为 `RunnableLambda`。

## 示例 {#examples}

```typescript
import { filterMessages, AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";

const messages = [
  new SystemMessage("you're a good assistant."),
  new HumanMessage({ content: "what's your name", id: "foo", name: "example_user" }),
  new AIMessage({ content: "steve-o", id: "bar", name: "example_assistant" }),
  new HumanMessage({ content: "what's your favorite color", id: "baz" }),
  new AIMessage({ content: "silicon blue" , id: "blah" }),
];

filterMessages(messages, {
  includeNames: ["example_user", "example_assistant"],
  includeTypes: ["system"],
  excludeIds: ["bar"],
});
```

筛选结果：

```typescript
[
  new SystemMessage("you're a good assistant."),
  new HumanMessage({ content: "what's your name", id: "foo", name: "example_user" }),
]
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L132)
