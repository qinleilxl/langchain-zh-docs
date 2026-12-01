---
title: content
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure/content
descriptionZh: "可选映射，按消息类型指定允许使用的内容块。"
status: translated
qualifiedName: "@langchain/core/messages/MessageStructure/content"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L298
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# content

> [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 的属性。

可选映射，按消息类型指定允许使用的内容块。

可以只为部分消息角色指定允许的内容块，例如仅限制用户消息可接受的文本块、图像块等。该配置用于 TypeScript 类型推断。

## 签名 {#signature}

```typescript
readonly content?: Partial<{
  [key in MessageType]: ContentBlock;
}>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L298)
