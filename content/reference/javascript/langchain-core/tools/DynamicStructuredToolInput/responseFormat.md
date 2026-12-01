---
title: responseFormat
kind: property
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput/responseFormat
descriptionZh: "工具的响应格式。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredToolInput/responseFormat"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L96
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
responseFormat?: ResponseFormat;
```

此条目属于 [`DynamicStructuredToolInput`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredToolInput)。

工具的响应格式。

使用 `"content"` 时，将工具输出作为 `ToolMessage` 的内容。使用 `"content_and_artifact"` 时，工具必须返回二元组，分别对应消息内容和产物，即 `[content, artifact]`。

默认值为 `"content"`。

