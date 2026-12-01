---
title: language_models/compat
kind: module
source: https://reference.langchain.com/javascript/langchain-core/language_models/compat
descriptionZh: "将旧式聊天模型分块输出转换为新的流式事件。"
status: translated
qualifiedName: "@langchain/core/language_models/compat"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/compat.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

兼容层把旧版 `_streamResponseChunks()` 产生的 `ChatGenerationChunk` 或 `AIMessageChunk` 转成 `ChatModelStreamEvent`。这样还使用分块输出的集成也能接入统一的流式事件协议。

## 导入 {#signature}

```typescript
import { convertChunksToEvents, finalizeContentBlock } from "@langchain/core/language_models/compat";
```

## 函数 {#functions}

### [`convertChunksToEvents`](https://reference.langchain.com/javascript/langchain-core/language_models/compat/convertChunksToEvents) {#member-convertChunksToEvents-0}

接收旧式 `ChatGenerationChunk` 异步可迭代对象，产生包含类型化增量的聊天模型事件。

### [`finalizeContentBlock`](https://reference.langchain.com/javascript/langchain-core/language_models/compat/finalizeContentBlock) {#member-finalizeContentBlock-1}

完成内容块以生成结束事件。对工具调用块，会尝试把累积参数解析为 JSON；无法解析时生成 `invalid_tool_call` 块。
