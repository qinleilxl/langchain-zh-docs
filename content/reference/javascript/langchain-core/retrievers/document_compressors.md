---
title: retrievers/document_compressors
kind: module
source: https://reference.langchain.com/javascript/langchain-core/retrievers/document_compressors
descriptionZh: "文档压缩器的抽象基类。"
status: translated
qualifiedName: "@langchain/core/retrievers/document_compressors"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/retrievers/document_compressors/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

压缩器在检索之后根据查询处理已有文档；具体如何筛选或压缩由实现决定。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/retrievers/document_compressors";
```

## 类 {#classes}

### [`BaseDocumentCompressor`](https://reference.langchain.com/javascript/langchain-core/retrievers/document_compressors/BaseDocumentCompressor) {#member-BaseDocumentCompressor-0}

文档压缩器的基类。所有文档压缩器都应继承此类。
