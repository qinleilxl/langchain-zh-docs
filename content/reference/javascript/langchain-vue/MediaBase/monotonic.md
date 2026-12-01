---
title: monotonic
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase/monotonic
descriptionZh: 用于诊断内容块索引是否按顺序到达。
status: translated
qualifiedName: @langchain/vue/MediaBase.monotonic
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L128
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# monotonic

> `MediaBase` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

用于诊断内容块索引是否按顺序到达。索引乱序或跳过预期值时为 `false`；允许相邻的数据块使用相同索引。

## 签名 {#signature}

```typescript
readonly monotonic: boolean
```

返回 [MediaBase 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaBase#member-monotonic-5)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L128)。
