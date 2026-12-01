---
title: Document
kind: class
source: https://reference.langchain.com/javascript/langchain-core/documents/Document
descriptionZh: "保存文档正文、元数据和可选标识符。"
status: translated
qualifiedName: "@langchain/core/documents/Document"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/documents/document.ts#L38
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Document

> `@langchain/core/documents` 类。上游参考页标注为自 v1.4 起提供。

用于处理文档的数据类型。它实现 `DocumentInput` 与 `DocumentInterface`。

## 签名 {#signature}

```typescript
export class Document<
  Metadata extends Record<string, any> = Record<string, any>,
> implements DocumentInput, DocumentInterface
```

## 相关文档 {#related-docs}

- [使用 LangChain 构建语义搜索引擎](https://docs.langchain.com/oss/javascript/langchain/knowledge-base)
- [Cohere 重排序集成](https://docs.langchain.com/oss/javascript/integrations/document_compressors/cohere_rerank)
- [Google Cloud SQL for PostgreSQL 集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores/google_cloudsql_pg)
- [HyDE 集成](https://docs.langchain.com/oss/javascript/integrations/retrievers/hyde)
- [MemoryVectorStore 集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores/memory)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/documents/Document/constructor) {#member-constructor-0}

```typescript
constructor(fields: DocumentInput<Metadata>)
```

传入 [`DocumentInput<Metadata>`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInput)。构造函数把正文转换为字符串，将缺省的元数据设为空对象，并保留传入的 `id`。尽管类型要求传入 `pageContent`，源码在收到 `undefined` 时会把正文设为空字符串。

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`，可选。可选的文档标识符。建议在同一文档集合内唯一，并采用 UUID 格式；此类型不强制要求这两点。

### `metadata` {#member-metadata-1}

类型：`Metadata`。附加到文档上的元数据对象。

### `pageContent` {#member-pageContent-2}

类型：`string`。文档正文。

相关接口：[`DocumentInput`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInput)、[`DocumentInterface`](https://reference.langchain.com/javascript/langchain-core/documents/DocumentInterface)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/documents/document.ts#L38)
