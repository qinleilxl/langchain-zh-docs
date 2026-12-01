---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk/constructor
descriptionZh: "可传入带有 role 角色名称的字段对象。也可以将分块内容和角色名称作为两个位置参数传入。"
status: translated
qualifiedName: "@langchain/core/messages/ChatMessageChunk/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L88
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> `@langchain/core/messages` 中 [`ChatMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ChatMessageChunk) 的构造函数。

可传入带有 `role` 角色名称的字段对象。也可以将分块内容和角色名称作为两个位置参数传入。

## 签名 {#signature}

```typescript
constructor(
  content: $InferMessageContent<TStructure, "generic">,
  role: string
);

constructor(fields: ChatMessageFields<TStructure>);
```

## 参数 {#parameters}

### `content` {#content}

类型：`$InferMessageContent<TStructure, "generic">`。是否必填取决于所用重载。聊天消息的内容。

### `role` {#role}

类型：`string`。是否必填取决于所用重载。自定义聊天角色的名称。

### `fields` {#fields}

类型：`ChatMessageFields<TStructure>`。包含分块内容和角色名称的字段对象。

## 返回值 {#returns}

`ChatMessageChunk<TStructure>`。构造一个聊天消息分块实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/chat.ts#L88)
