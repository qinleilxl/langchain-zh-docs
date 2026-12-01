---
title: MessageOutputVersion
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion
descriptionZh: 指定消息内容使用兼容格式还是标准内容块格式。
status: translated
qualifiedName: "@langchain/core/messages/MessageOutputVersion"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L54
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageOutputVersion

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

指定消息内容使用兼容格式还是标准内容块格式。

- `"v0"`：消息内容可用简单字符串或内容块数组表示，兼容旧格式。
- `"v1"`：消息内容使用结构化的内容块数组，具体类型由消息结构定义，并可通过块的 `type` 字段区分。工具消息另有依据工具输出类型推导内容的规则。

## 签名 {#signature}

```typescript
export type MessageOutputVersion = "v0" | "v1";
```

## 示例 {#examples}

```typescript
// v0 format - simple content representation
const v0Message: Message<{ outputVersion: "v0", content: ... }> = {
  type: "human",
  content: "Hello world" // string | Array<ContentBlock | ContentBlock.Text>
};

// v1 format - structured content blocks
const v1Message: Message<{ outputVersion: "v1", content: ... }> = {
  type: "human",
  content: [
    { type: "text", text: "Hello world" },
    { type: "image", image_url: "..." }
  ] // Array<ContentBlock | ...> (determined by the structure)
};
```

上游示例中的 `...` 是类型占位符。实际使用时，应在消息结构中指定各角色允许的内容块，并采用相应内容块的字段格式。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L54)
