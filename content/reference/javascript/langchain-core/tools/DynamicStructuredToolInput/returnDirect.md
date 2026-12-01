---
title: returnDirect
kind: property
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/returnDirect
descriptionZh: "是否直接返回工具的结果。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredToolInput/returnDirect"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L349
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
returnDirect?: boolean;
```

此条目属于 [`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)。

是否直接返回工具的结果。

设为 `true` 时，智能体调用此工具后应停止继续循环。

未指定时，工具默认不会要求智能体直接返回其结果。

