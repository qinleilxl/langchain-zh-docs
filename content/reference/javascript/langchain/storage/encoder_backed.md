---
source: https://reference.langchain.com/javascript/langchain/storage/encoder_backed
title: storage/encoder_backed
kind: module
status: translated
version: 1.6.6
sourceDate: 2026-11-15
since: 1.1
qualifiedName: "langchain/storage/encoder_backed"
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/storage/encoder_backed.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
descriptionZh: 在底层存储上对键和值进行编码和解码，也可用字节存储来保存文档。
---

在底层存储上对键和值进行编码和解码，也可用字节存储来保存文档。

## 导入 {#signature}

```typescript
import { ... } from "langchain/storage/encoder_backed";
```

将示例中的 `...` 替换为要导入的标识符。

## 函数 {#functions}

### [`createDocumentStoreFromByteStore`](https://reference.langchain.com/javascript/langchain/storage/encoder_backed/createDocumentStoreFromByteStore) {#member-createDocumentStoreFromByteStore-0}

返回类型：`EncoderBackedStore<string, Document<Record<string, any>>, Uint8Array<ArrayBufferLike>>`。

## 类 {#classes}

### [`EncoderBackedStore`](https://reference.langchain.com/javascript/langchain/storage/encoder_backed/EncoderBackedStore) {#member-EncoderBackedStore-0}

继承自 `BaseStore`，在底层存储之上提供抽象层，用于编码和解码键和值。
