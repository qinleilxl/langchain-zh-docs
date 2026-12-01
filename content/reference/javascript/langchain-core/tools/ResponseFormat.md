---
title: ResponseFormat
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ResponseFormat
descriptionZh: "指定工具返回消息内容，或同时返回内容和产物。"
status: translated
qualifiedName: "@langchain/core/tools/ResponseFormat"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L30
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ResponseFormat = "content" | "content_and_artifact" | string;
```

默认使用 `"content"`。使用 `"content_and_artifact"` 时，返回值必须有两项，依次是消息内容和产物。该类型也允许其他字符串值。

