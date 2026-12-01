---
title: types/stream
kind: module
source: https://reference.langchain.com/javascript/langchain-core/types/stream
descriptionZh: "可异步迭代的可读流，以及流式事件的数据类型。"
status: translated
qualifiedName: "@langchain/core/types/stream"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/types/stream.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

此模块集中导出流式处理所需的类型，包括可读流接口和 `streamEvents()` 的事件类型。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/types/stream";
```

## 类型别名 {#type-aliases}

### [`IterableReadableStreamInterface`](https://reference.langchain.com/javascript/langchain-core/types/stream/IterableReadableStreamInterface) {#member-IterableReadableStreamInterface-0}

可读流的异步迭代接口。这里采用专门的类型，以兼容 `web-streams-polyfill` 等运行环境中的类型定义。

### [`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEvent) {#member-StreamEvent-1}

`streamEvents()` 产生的流式事件的数据结构。

### [`StreamEventData`](https://reference.langchain.com/javascript/langchain-core/types/stream/StreamEventData) {#member-StreamEventData-2}

与 `StreamEvent` 一起传递的事件数据。
