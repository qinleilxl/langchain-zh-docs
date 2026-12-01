---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage/constructor
descriptionZh: "可传入带 tool_call_id 的字段对象。也可将消息内容、工具调用 ID 和可选名称分别作为位置参数传入。若要提供 artifact 或 status，请用字段对象形式。"
status: translated
qualifiedName: "@langchain/core/messages/ToolMessage/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L90
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage) 的构造函数。

可传入带 `tool_call_id` 的字段对象。也可将消息内容、工具调用 ID 和可选名称分别作为位置参数传入。若要提供 `artifact` 或 `status`，请用字段对象形式。

只传一个参数时，应传入 `ToolMessageFields<TStructure>` 对象。

## 签名 {#signature}

```typescript
constructor(
  fields: $InferMessageContent<TStructure, "tool"> | ToolMessageFields,
  tool_call_id: string,
  name?: string
);

constructor(fields: ToolMessageFields<TStructure>);
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`$InferMessageContent<TStructure, "tool"> | ToolMessageFields`。消息内容或填写消息各字段的对象。

### `tool_call_id` {#tool_call_id}

类型：`string`。是否必填取决于所用重载。工具调用的 ID，用来把工具结果对应到发起的调用。

### `name` {#name}

类型：`string`。是否必填取决于所用重载。消息参与者的名称，可省略。

## 返回值 {#returns}

`ToolMessage<TStructure>`。构造一个工具消息实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L90)
