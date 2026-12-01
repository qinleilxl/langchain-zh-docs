---
title: MessageContent
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageContent
descriptionZh: 表示消息的原始内容，可用字符串或内容块数组。
status: translated
qualifiedName: "@langchain/core/messages/MessageContent"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L52
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# MessageContent

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示消息的原始内容，可用字符串或内容块数组。

仅包含文本时可传入字符串；需要传递多个内容块或混合文本、图像等模态时可传入 [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock) 数组。此类型不同于按结构和角色推导的消息内容类型。

## 签名 {#signature}

```typescript
export type MessageContent = string | Array<ContentBlock>;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L52)
