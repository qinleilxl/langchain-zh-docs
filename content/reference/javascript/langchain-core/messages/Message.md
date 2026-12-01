---
title: Message
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/Message
descriptionZh: 定义用于组织语言模型上下文的消息对象。
status: translated
qualifiedName: "@langchain/core/messages/Message"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L798
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Message

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义用于组织语言模型上下文的消息对象。

此接口规定每条消息的基本结构。类型参数 `TStructure` 默认采用 [`StandardMessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/StandardMessageStructure)，`TRole` 默认采用 [`MessageType`](https://reference.langchain.com/javascript/langchain-core/messages/MessageType)，用于约束内容与响应元数据。

## 签名 {#signature}

```typescript
export interface Message<
  TStructure extends MessageStructure = StandardMessageStructure,
  TRole extends MessageType = MessageType,
> {
  readonly type: TRole;
  id?: string;
  name?: string;
  content: $InferMessageContent<TStructure, TRole>;
  response_metadata?: Partial<$InferResponseMetadata<TStructure, TRole>>;
}
```

## 属性 {#properties}

### `content` {#member-content-0}

类型：`$InferMessageContent<TStructure, TRole>`。必填。消息内容；可用形式由角色和消息结构决定。

### `id` {#member-id-1}

类型：`string`。可选。消息的唯一标识符。

### `name` {#member-name-2}

类型：`string`。可选。消息参与者的名称。多智能体系统可用它标识消息来自哪个智能体；一些模型提供商（如 [OpenAI Chat Completions API](https://platform.openai.com/docs/api-reference/chat/create)）也用它来区分同一角色下的不同参与者。

### `response_metadata` {#member-response_metadata-3}

类型：`Partial<$InferResponseMetadata<TStructure, TRole>>`。可选。消息的响应元数据，可以只给出结构中定义的部分字段。

### `type` {#member-type-4}

类型：`TRole`。必填，只读。消息类型，也用于标识其角色。

## 示例 {#examples}

```typescript
// Basic message with text content
const message: Message = {
  id: "msg-123",
  name: "user",
  type: "human",
  content: [{ type: "text", text: "Hello!" }]
};

// Basic ai message interface extension
interface MyMessage extends Message<StandardMessageStructure, "ai"> {
  // Additional AI-specific properties can be added here
}
`
// Custom message structure
interface CustomStructure extends MessageStructure {
  content: {
    ai: ContentBlock.Text | ContentBlock.ToolCall<"search", { query: string }>;
    human: ContentBlock.Text | ContentBlock.Multimodal.Image;
  };
}

// Create a message with custom structure
const message: Message<CustomStructure> = {
  id: "msg-123",
  name: "user",
  type: "ai",
  content: [
    { type: "text", text: "Hello!" },
    {
      type: "tool_call",
      name: "search",
      args: { query: "What is the capital of France?" }
    }
  ]
};
```

上游示例组合了多个片段，不能直接整段运行。请分开使用两处 `const message`，删去片段间多余的反引号，并在本版本中使用 `ContentBlock.Tools.ToolCall` 表示工具调用块。

### 用名称标记参与者 {#participant-name-example}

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

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L798)
