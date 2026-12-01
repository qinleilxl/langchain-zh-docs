---
title: Standard
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Tools/Standard
descriptionZh: 汇集工具调用与工具结果相关的标准内容块。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/Tools/Standard"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L153
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Standard

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集工具调用与工具结果相关的标准内容块。

涵盖客户端工具调用、流式分块、无效调用，以及服务端工具调用、分块和结果。可根据块的 `type` 选择相应的处理方式。

## 签名 {#signature}

```typescript
export type Standard =
  | ToolCall
  | ToolCallChunk
  | InvalidToolCall
  | ServerToolCall
  | ServerToolCallChunk
  | ServerToolCallResult;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/tools.ts#L153)
