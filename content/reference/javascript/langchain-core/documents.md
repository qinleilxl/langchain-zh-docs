---
title: documents
kind: module
source: https://reference.langchain.com/javascript/langchain-core/documents
descriptionZh: "LangChain 文档的数据结构，以及批量和逐条文档转换的基类。"
status: translated
qualifiedName: "@langchain/core/documents"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/documents/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

文档由内容和相关元数据组成。文档转换器可以把多个输入转换成数量不同的结果，也可以为每个输入产生一条输出。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/documents";
```

## 类 {#classes}

### [`BaseDocumentTransformer`](https://reference.langchain.com/javascript/langchain-core/documents/BaseDocumentTransformer) {#member-BaseDocumentTransformer-0}

文档转换系统的抽象基类。转换器接收一组 `Document`，返回转换后的一组 `Document`。两组文档数量不一定相同，例如文本拆分器可以把一份长文档拆成多份短文档。

### [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) {#member-Document-1}

用于操作文档的类型，保存文本内容以及相应的元数据。

### [`MappingDocumentTransformer`](https://reference.langchain.com/javascript/langchain-core/documents/MappingDocumentTransformer) {#member-MappingDocumentTransformer-2}

文档转换器，每次为一份输入文档返回一份对应的转换结果。

## 接口 {#interfaces}

### [`DocumentInput`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInput) {#member-DocumentInput-0}

创建文档使用的输入数据。

### [`DocumentInterface`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInterface) {#member-DocumentInterface-1}

文档对外提供的字段和接口。
