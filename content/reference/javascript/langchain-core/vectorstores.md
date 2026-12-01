---
title: vectorstores
kind: module
source: https://reference.langchain.com/javascript/langchain-core/vectorstores
descriptionZh: "定义向量存储、检索器和最大边际相关性（MMR）检索选项。"
status: translated
qualifiedName: "@langchain/core/vectorstores"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/vectorstores.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

向量存储保存文档的嵌入向量，并以查询向量查找相似文档。此模块定义存储和检索的通用接口，具体存储方式由实现决定。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/vectorstores";
```

## 类 {#classes}

### [`SaveableVectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/SaveableVectorStore) {#member-SaveableVectorStore-0}

继承 `VectorStore`，定义向量存储的保存和加载约定。保存格式由具体实现决定：子类需要实现 `save()` 处理自己的序列化逻辑；`load()` 则使用兼容的 `EmbeddingsInterface` 从已保存的数据重建存储实例。

### [`VectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore) {#member-VectorStore-1}

用于在嵌入文档上执行相似度搜索的抽象类。提供添加已计算的向量或文档、按条件删除文档以及执行相似度搜索（可选返回分数）的方法。具体存储机制和抽象方法的行为由子类实现。

### [`VectorStoreRetriever`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetriever) {#member-VectorStoreRetriever-2}

从向量存储中按向量相似度或最大边际相关性（MMR）检索文档。它继承 `BaseRetriever`，可向底层向量存储添加文档，也可带选项执行检索。

## 接口 {#interfaces}

### [`VectorStoreInterface`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreInterface) {#member-VectorStoreInterface-0}

定义文档向量的存储、检索和相似度搜索接口。可根据向量嵌入添加、删除和搜索文档，并支持可选的筛选条件及按相关性检索。

### [`VectorStoreRetrieverInterface`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverInterface) {#member-VectorStoreRetrieverInterface-1}

扩展 `BaseRetrieverInterface`，让检索器可通过向量存储添加文档、保存和检索文档嵌入，并按向量相似度检索文档。

## 类型别名 {#type-aliases}

### [`MaxMarginalRelevanceSearchOptions`](https://reference.langchain.com/javascript/langchain-core/vectorstores/MaxMarginalRelevanceSearchOptions) {#member-MaxMarginalRelevanceSearchOptions-0}

最大边际相关性（MMR）的搜索选项。MMR 兼顾文档对查询的相似度与结果之间的多样性。

- `fetchK`（可选）：应用 MMR 算法前先从向量存储取出的候选文档数。算法从这些文档中选择兼顾相关性和多样性的结果。
- `filter`（可选）：类型为 `FilterType` 的筛选条件，用于限定候选文档。
- `k`：最终返回的文档数。
- `lambda`（可选）：取值从 `0` 到 `1`。`0` 强调多样性，`1` 强调与查询的相似度，中间值在两者之间折中。

### [`VectorStoreRetrieverInput`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverInput) {#member-VectorStoreRetrieverInput-1}

创建 `VectorStoreRetriever` 时使用的配置，包含 `BaseRetrieverInput` 的通用参数及此检索器特有的相似度或 MMR 搜索参数。

- `callbacks`（可选）：处理检索事件的回调数组，可用于日志、错误处理或报告进度。
- `tags`（可选）：为检索操作添加上下文标签，用于分类和追踪。
- `metadata`（可选）：记录上下文信息的键值对，可用于日志和审计。
- `verbose`（可选）：是否在检索期间启用详细日志和输出，默认关闭。
- `vectorStore`：实现 `VectorStoreInterface` 的存储实例，用于存储和检索文档。
- `k`（可选）：每次查询返回的文档数，默认为 `4`。
- `filter`（可选）：由向量存储定义的 `FilterType` 筛选条件。
- `searchType`：`"similarity"` 仅按与查询的向量相似度检索；`"mmr"` 在相似度与多样性之间折中。
- `searchKwargs`（可选）：仅在 `searchType` 为 `"mmr"` 时使用。包含 `fetchK`（参加 MMR 筛选的候选文档数）和 `lambda`（相关性与多样性的权衡系数；`0` 强调多样性，`1` 强调相关性）。

### [`VectorStoreRetrieverMMRSearchKwargs`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStoreRetrieverMMRSearchKwargs) {#member-VectorStoreRetrieverMMRSearchKwargs-2}

为 `VectorStoreRetriever` 的 MMR 搜索配置相关性与多样性之间的取舍。

- `fetchK`（可选）：应用 MMR 前取出的候选文档数。
- `lambda`（可选）：从 `0` 到 `1`；`0` 强调多样性，`1` 强调与查询的相似度，中间值在两者之间折中。
