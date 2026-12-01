---
title: properties
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure/properties
descriptionZh: "可选映射，为各类消息定义额外属性。"
status: translated
qualifiedName: "@langchain/core/messages/MessageStructure/properties"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L305
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# properties

> [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 的属性。

可选映射，为各类消息定义额外属性。

按消息类型提供包含所需字段的对象，例如自定义元数据。可只为部分消息类型声明属性；字段值的类型可以各不相同。

## 签名 {#signature}

```typescript
readonly properties?: Partial<{
  [key in MessageType]: Record<string, unknown>;
}>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L305)
