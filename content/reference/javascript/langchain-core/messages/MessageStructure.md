---
title: MessageStructure
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure
descriptionZh: 为不同类型的消息定义内容、附加属性及其支持的工具。
status: translated
qualifiedName: "@langchain/core/messages/MessageStructure"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L281
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageStructure

> `@langchain/core/messages` 接口。自 v1.4 起提供。

为不同类型的消息定义内容、附加属性及其支持的工具。

此接口为 [`Message`](https://reference.langchain.com/javascript/langchain-core/messages/Message) 和 [`BaseMessageFields`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageFields) 提供类型约束。`TTools` 默认是 `MessageToolSet`；也可以传入更具体的工具映射，以推导工具调用及工具输出的类型。

## 签名 {#signature}

```typescript
export interface MessageStructure<
  TTools extends MessageToolSet = MessageToolSet,
> {
  readonly outputVersion?: MessageOutputVersion;
  readonly tools?: TTools;
  readonly content?: Partial<{
    [key in MessageType]: ContentBlock;
  }>;
  readonly properties?: Partial<{
    [key in MessageType]: Record<string, unknown>;
  }>;
}
```

## 属性 {#properties}

### `content` {#member-content-0}

类型：`Partial<{ [key in MessageType]: ContentBlock }>`。可选，只读。把消息类型映射到允许的内容块类型，例如文本、图像或这些类型的联合。

### `outputVersion` {#member-outputVersion-1}

类型：`MessageOutputVersion`。可选，只读。选择 [`MessageOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion)，未指定时按 `"v0"` 处理。

### `properties` {#member-properties-2}

类型：`Partial<{ [key in MessageType]: Record<string, unknown> }>`。可选，只读。按消息类型定义额外属性，例如为 AI 消息指定响应元数据的结构。

### `tools` {#member-tools-3}

类型：`TTools`。可选，只读。此结构支持的工具集合。每个工具定义其输入和输出类型，参见 [`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

## 示例 {#examples}

```typescript
// Basic message structure with just content blocks
interface SimpleMessageStructure extends MessageStructure {
  content: {
    human: ContentBlock.Text;
    // allows for text + reasoning blocks in ai messages
    ai: ContentBlock.Text | ContentBlock.Reasoning;
  }
}

// Message structure with tools and properties
interface AdvancedMessageStructure extends MessageStructure {
  tools: {
    calculator: MessageToolDefinition<
      { operation: string; numbers: number[] },
      number
    >;
  };
  content: {
    // allows for text + image blocks in human messages
    human: ContentBlock.Text | ContentBlock.Multimodal.Image;
    // only allows for text blocks in ai messages
    ai: ContentBlock.Text;
  };
  properties: {
    // pins properties to ai messages
    ai: {
      response_metadata: {
        confidence: number;
        model: string;
      };
    };
  }
}

// Using with $MergeMessageStructure to combine structures
// The resulting type when passed into BaseMessage will have a calculator tool,
// allow for text + image blocks in human messages,
// and text + reasoning blocks + additional arbitrary properties in ai messages.
type CombinedStructure = $MergeMessageStructure<
  SimpleMessageStructure,
  AdvancedMessageStructure
>;

// Using in a Message object
const message: Message<CombinedStructure> = {
  id: "msg-123",
  type: "human",
  content: [
    { type: "text", text: "Hello!" }
    { type: "image", mimeType: "image/jpeg", url: "https://example.com/image.jpg" }
    // this block will throw an error because it's not defined in the structure
    { type: "reasoning", reasoning: "The answer is 42" }
  ]
};
```

以上为上游示例。实际编写时要用逗号分隔数组中的块；示例最后那个 `reasoning` 块用于说明类型校验失败的情形，不应放入这条用户消息。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L281)
