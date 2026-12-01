---
title: RawInputToolCallChunk
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/RawInputToolCallChunk
descriptionZh: 为流式工具调用分块标记未经 JSON 编码的原始工具输入。
status: translated
qualifiedName: "@langchain/core/messages/RawInputToolCallChunk"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L39
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RawInputToolCallChunk

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

为流式工具调用分块标记未经 JSON 编码的原始工具输入。

这是在 [`ToolCallChunk`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCallChunk) 上增加的集成层约定。模型提供商的集成代码可在运行时附加 `isCustomTool: true`；该字段不属于公开的基础分块类型，也并非所有工具输入都需要。

## 签名 {#signature}

```typescript
export type RawInputToolCallChunk = ToolCallChunk & { isCustomTool?: boolean };
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L39)
