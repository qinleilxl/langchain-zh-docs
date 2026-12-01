---
title: getBufferString
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/getBufferString
descriptionZh: 将聊天消息历史格式化为紧凑的字符串。
status: translated
qualifiedName: "@langchain/core/messages/getBufferString"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L374
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getBufferString

> `@langchain/core/messages` 函数。自 v1.4 起提供。

将聊天消息按角色和内容格式化为紧凑的字符串，供记忆组件使用。每条消息各占一个条目，条目之间以换行符分隔。如果消息设置了 `name`，则在内容前显示该名称。文本内容照原样输出，图片、音频、视频和文件等多模态内容以简短占位符显示，例如 `[image]`，避免把 Base64 数据或其他元数据直接转成字符串。

AI 消息的工具调用会以 JSON 附在内容之后。工具调用 ID 超过 64 个字符时，输出只保留它的前 64 个字符，并加上 `...`。这不会改动原消息。

## 签名 {#signature}

```typescript
getBufferString(
  messages: BaseMessage<MessageStructure<MessageToolSet>, MessageType>[],
  humanPrefix: string = "Human",
  aiPrefix: string = "AI"
): string
```

## 参数 {#parameters}

### `messages` {#messages}

类型：[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)[]。必填。要格式化的聊天消息。支持 `human`、`ai`、`system`、`tool` 和 `generic`。

### `humanPrefix` {#humanPrefix}

类型：`string`。可选。用户消息的角色前缀，默认为 `"Human"`。

### `aiPrefix` {#aiPrefix}

类型：`string`。可选。AI 消息的角色前缀，默认为 `"AI"`。

## 返回值 {#returns}

`string`。按输入顺序格式化的聊天历史。

## 示例 {#examples}

下面的 `[tool_calls]` 仅表示工具调用出现在何处，实际输出的是 JSON。

```plaintext
Human: What's the weather?
AI: Let me check...[tool_calls]
Tool: 72°F and sunny
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L374)
