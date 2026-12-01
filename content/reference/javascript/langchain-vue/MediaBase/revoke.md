---
title: revoke
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/revoke
descriptionZh: 释放当前缓存的对象 URL（如果存在）。
status: translated
qualifiedName: @langchain/vue/MediaBase.revoke
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L135
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# revoke

> `MediaBase` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

释放当前缓存的对象 URL（如果存在）。下次访问 [`objectURL`](https://reference.langchain.com/javascript/langchain-vue/MediaBase/objectURL) 时，会根据 `Blob` 生成新的对象 URL。此方法是幂等的，重复调用不会产生额外影响。

## 签名 {#signature}

```typescript
revoke(): void
```

## 返回值 {#returns}

`void`。

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-revoke-0)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L135)。
