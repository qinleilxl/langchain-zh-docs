---
title: name
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/name
descriptionZh: "消息参与者的可选名称。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageChunk/name"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L241
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# name

> `@langchain/core/messages` 中 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) 的属性。

消息参与者的可选名称。

在多智能体系统中，可以使用 `name` 标记消息是由哪个智能体生成的。

OpenAI 等提供商可以用 `name` 区分角色相同的参与者。例如，使用 OpenAI Chat Completions API 时，该名称会随消息发送给模型。

## 签名 {#signature}

```typescript
name?: string;
```

## 示例 {#examples}

```typescript
// Setting name on an AIMessage to identify the agent
const message = new AIMessage({
  content: "I'll handle the calendar scheduling.",
  name: "calendar_agent"
});

// In a multi-agent system, this helps track message origins
const researcherMessage = new AIMessage({
  content: "Here are the findings...",
  name: "researcher"
});
const writerMessage = new AIMessage({
  content: "I've drafted the report.",
  name: "writer"
});
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L241)
