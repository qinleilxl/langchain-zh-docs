---
title: document_loaders/base
kind: module
source: https://reference.langchain.com/javascript/langchain-core/document_loaders/base
descriptionZh: "文档加载器的接口和抽象基类。"
status: translated
qualifiedName: "@langchain/core/document_loaders/base"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/document_loaders/base.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

具体的加载器实现 `load()`。基类提供将加载与文档拆分连起来的 `loadAndSplit()` 默认实现。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/document_loaders/base";
```

## 类 {#classes}

### [`BaseDocumentLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/base/BaseDocumentLoader) {#member-BaseDocumentLoader-0}

抽象类，为 `DocumentLoader` 接口的 `loadAndSplit()` 提供默认实现。`load()` 仍为抽象方法，必须由子类实现。

## 接口 {#interfaces}

### [`DocumentLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/base/DocumentLoader) {#member-DocumentLoader-0}

定义加载和拆分文档的方法的接口。
