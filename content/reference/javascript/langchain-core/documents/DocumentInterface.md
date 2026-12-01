---
title: DocumentInterface
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/documents/DocumentInterface
descriptionZh: "文档实例对外提供的正文、元数据和标识符。"
status: translated
qualifiedName: "@langchain/core/documents/DocumentInterface"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/documents/document.ts#L18
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DocumentInterface

> `@langchain/core/documents` 接口。上游参考页标注为自 v1.4 起提供。

表示可作为文档使用的对象。正文与元数据必填，标识符可省略。

## 签名 {#signature}

```typescript
export interface DocumentInterface<
  Metadata extends Record<string, any> = Record<string, any>,
> {
  pageContent: string;
  metadata: Metadata;
  id?: string;
}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`，可选。可选的文档标识符。建议在同一文档集合内唯一，并采用 UUID 格式；此类型不强制要求这两点。

### `metadata` {#member-metadata-1}

类型：`Metadata`，必填。与正文一同保存的键值信息。

### `pageContent` {#member-pageContent-2}

类型：`string`，必填。文档正文。

参见 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/documents/document.ts#L18)
