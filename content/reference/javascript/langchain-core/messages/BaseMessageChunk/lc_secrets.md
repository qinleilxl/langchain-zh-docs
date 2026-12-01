---
title: lc_secrets
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk/lc_secrets
descriptionZh: "将构造参数中的机密字段路径映射到机密标识符。它让序列化结果引用机密标识符而不是保存原值；默认未设置。"
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageChunk/lc_secrets"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L133
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_secrets

> `@langchain/core/messages` 中 [`BaseMessageChunk`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageChunk) 的属性。

将构造参数中的机密字段路径映射到机密标识符。它让序列化结果引用机密标识符而不是保存原值；默认未设置。

## 签名 {#signature}

```typescript
get lc_secrets(): { [key: string]: string } | undefined
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L133)
