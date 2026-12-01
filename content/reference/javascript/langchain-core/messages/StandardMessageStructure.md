---
title: StandardMessageStructure
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/StandardMessageStructure
descriptionZh: 定义未指定自定义结构时使用的基础消息结构。
status: translated
qualifiedName: "@langchain/core/messages/StandardMessageStructure"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L467
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# StandardMessageStructure

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义未指定自定义结构时使用的基础消息结构。

此接口继承 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)，为常用消息角色补上内容块和元数据的类型定义。类或接口使用这些定义进行类型推导。

## 签名 {#signature}

```typescript
export interface StandardMessageStructure extends MessageStructure {
  content: {
    ai: ContentBlock.Text;
    human: ContentBlock.Text;
    system: ContentBlock.Text;
    tool: ContentBlock.Text;
  };
  properties: {
    ai: {
      response_metadata: ResponseMetadata;
      usage_metadata: UsageMetadata;
    };
    human: {
      response_metadata: Record<string, unknown>;
    };
    system: {
      response_metadata: Record<string, unknown>;
    };
    tool: {
      response_metadata: Record<string, unknown>;
    };
  };
}
```

## 属性 {#properties}

### `content` {#member-content-0}

类型：`StandardMessageStructure["content"]`。声明 AI、用户、系统和工具四类消息的标准文本块类型。

### `outputVersion` {#member-outputVersion-1}

类型：`MessageOutputVersion`。可选，只读。选择 [`MessageOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion)，未指定时按 `"v0"` 处理。

### `properties` {#member-properties-2}

类型：`StandardMessageStructure["properties"]`。规定各角色的响应元数据结构；AI 消息使用 [`ResponseMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/ResponseMetadata)，并额外包含 [`UsageMetadata`](https://reference.langchain.com/javascript/langchain-core/messages/UsageMetadata)。

### `tools` {#member-tools-3}

类型：`MessageToolSet`。可选，只读。沿用基础结构中的工具集合类型。

## 继承自 MessageStructure 的属性 {#inherited-properties}

### `content` {#inherited-MessageStructure-content-0}

参见本页的 [`content`](#member-content-0) 和 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 中的定义。

### `outputVersion` {#inherited-MessageStructure-outputVersion-1}

参见本页的 [`outputVersion`](#member-outputVersion-1) 和 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 中的定义。

### `properties` {#inherited-MessageStructure-properties-2}

参见本页的 [`properties`](#member-properties-2) 和 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 中的定义。

### `tools` {#inherited-MessageStructure-tools-3}

参见本页的 [`tools`](#member-tools-3) 和 [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 中的定义。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L467)
