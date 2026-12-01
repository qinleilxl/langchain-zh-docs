---
title: indexing
kind: module
source: https://reference.langchain.com/javascript/langchain-core/indexing
descriptionZh: "将文档来源同步到向量存储，并用记录管理器追踪状态。"
status: translated
qualifiedName: "@langchain/core/indexing"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/indexing/index.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

索引流程通过内容及元数据的哈希识别文档，并借助记录管理器决定哪些文档需要更新、清理或跳过。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/indexing";
```

## 函数 {#functions}

### [`_batch`](https://reference.langchain.com/javascript/langchain-core/indexing/_batch) {#member-_batch-0}

将数据按给定大小分批。

### [`_deduplicateInOrder`](https://reference.langchain.com/javascript/langchain-core/indexing/_deduplicateInOrder) {#member-_deduplicateInOrder-1}

对已计算哈希的文档去重，保留每项首次出现的顺序。

### [`_getSourceIdAssigner`](https://reference.langchain.com/javascript/langchain-core/indexing/_getSourceIdAssigner) {#member-_getSourceIdAssigner-2}

将来源 ID 配置转换为一个给文档分配来源 ID 的函数。

### [`_isBaseDocumentLoader`](https://reference.langchain.com/javascript/langchain-core/indexing/_isBaseDocumentLoader) {#member-_isBaseDocumentLoader-3}

判断输入是否为供索引流程使用的文档加载器。

### [`index`](https://reference.langchain.com/javascript/langchain-core/indexing/index) {#member-index-4}

将文档来源中的数据加入向量存储。索引功能用管理器记录向量存储内已有的文档，判断哪些已经更新、哪些需要删除，以及哪些应当跳过。目前以文档哈希作为索引依据，调用者不能自行指定文档的 `uid`。

## 类 {#classes}

### [`_HashedDocument`](https://reference.langchain.com/javascript/langchain-core/indexing/_HashedDocument) {#member-_HashedDocument-0}

为 `Document` 计算哈希后的表示。哈希基于正文和元数据，供索引流程使用。

### [`RecordManager`](https://reference.langchain.com/javascript/langchain-core/indexing/RecordManager) {#member-RecordManager-1}

记录文档键、更新时间等索引状态，供索引流程查验和更新。

## 接口 {#interfaces}

### [`HashedDocumentInterface`](https://reference.langchain.com/javascript/langchain-core/indexing/HashedDocumentInterface) {#member-HashedDocumentInterface-0}

包含文档哈希信息的接口。

### [`RecordManagerInterface`](https://reference.langchain.com/javascript/langchain-core/indexing/RecordManagerInterface) {#member-RecordManagerInterface-1}

定义记录管理器需要实现的操作。

## 类型别名 {#type-aliases}

### [`CleanupMode`](https://reference.langchain.com/javascript/langchain-core/indexing/CleanupMode) {#member-CleanupMode-0}

指定索引时如何清理旧文档。

### [`IndexOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/IndexOptions) {#member-IndexOptions-1}

文档索引选项。

### [`ListKeyOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/ListKeyOptions) {#member-ListKeyOptions-2}

列出记录键时使用的筛选选项。

### [`UpdateOptions`](https://reference.langchain.com/javascript/langchain-core/indexing/UpdateOptions) {#member-UpdateOptions-3}

更新索引记录时使用的选项。

## 变量 {#variables}

### `UUIDV5_NAMESPACE` {#member-UUIDV5_NAMESPACE-0}

为索引文档生成确定性 UUID v5 时使用的命名空间。
