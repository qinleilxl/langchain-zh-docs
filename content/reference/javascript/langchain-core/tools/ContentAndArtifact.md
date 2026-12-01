---
title: ContentAndArtifact
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ContentAndArtifact
descriptionZh: "将消息内容与原始产物配对的二元组。"
status: translated
qualifiedName: "@langchain/core/tools/ContentAndArtifact"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L56
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ContentAndArtifact = [MessageContent, any];
```

第一项为消息内容 `MessageContent`，第二项为可由调用方保留的产物。设置 `responseFormat: "content_and_artifact"` 时，工具应返回此形状。

相关类型：[`MessageContent`](https://reference.langchain.com/javascript/langchain-core/messages/MessageContent)。

