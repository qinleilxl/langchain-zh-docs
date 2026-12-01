---
title: ImageDetail
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ImageDetail
descriptionZh: 指定旧式图像地址块的图像细节级别。
status: translated
qualifiedName: "@langchain/core/messages/ImageDetail"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L7
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ImageDetail

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

指定旧式图像地址块的图像细节级别。

[`MessageContentImageUrl`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContentImageUrl) 的 `detail` 字段接受 `"auto"`（自动）、`"low"`（低）或 `"high"`（高）。

## 签名 {#signature}

```typescript
export type ImageDetail = "auto" | "low" | "high";
```

## 弃用说明 {#deprecated}

旧版数据内容块已弃用，请改用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L7)
