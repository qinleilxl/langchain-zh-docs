---
title: utils/chunk_array
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/chunk_array
descriptionZh: "把数组按指定大小拆成连续的子数组。"
status: translated
qualifiedName: "@langchain/core/utils/chunk_array"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/chunk_array.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`chunkArray` 按原有顺序将数组拆成多块。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/chunk_array";
```

## 函数 {#functions}

### [`chunkArray`](https://reference.langchain.com/javascript/langchain-core/utils/chunk_array/chunkArray) {#member-chunkArray-0}

按 `chunkSize` 对 `arr` 分块，并返回子数组的数组。最后一块可以短于指定大小。
