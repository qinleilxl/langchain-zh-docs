---
title: Build a semantic search engine with LangChain
titleZh: 用 LangChain 构建语义搜索引擎
source: https://docs.langchain.com/oss/javascript/langchain/knowledge-base
status: translated
---

> ## 文档索引
> 获取完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先从索引中查找相关页面。

# 用 LangChain 构建语义搜索引擎

## 概览 {#overview}

使用 LangChain 的[嵌入](https://docs.langchain.com/oss/javascript/integrations/embeddings.md)和[向量存储](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)，为一份 PDF 构建语义搜索引擎。它能找到与查询意思相近的段落，还可以把检索器接入[检索增强生成（RAG）](https://docs.langchain.com/oss/javascript/deepagents/retrieval.md)或其他大语言模型工作流。

本教程涵盖以下步骤：

1. 从 PDF 创建 `Document` 对象。
2. 生成嵌入向量。
3. 加载并切分 PDF。
4. 在向量存储中为文本块建立索引，并按相似度查询。
5. 将向量存储封装成检索器。

本指南也给出了一个基于该搜索引擎的最简 RAG 实现。

### 相关概念 {#concepts}

本教程侧重文本检索，涉及以下概念：

* [`Document`（文档）](https://reference.langchain.com/javascript/langchain-core/documents/Document)
* [文本切分器](https://docs.langchain.com/oss/javascript/integrations/splitters.md)
* [嵌入向量](https://docs.langchain.com/oss/javascript/integrations/embeddings.md)
* [向量存储](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)和[检索器](https://docs.langchain.com/oss/javascript/integrations/retrievers.md)

## 准备工作 {#setup}

### 安装依赖 {#install-dependencies}

本教程通过 `pdf-parse` 包读取 PDF：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm i pdf-parse
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add pdf-parse
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add pdf-parse
```

详见[安装指南](https://docs.langchain.com/oss/javascript/langchain/install.md)。

### 配置 LangSmith {#configure-langsmith}

使用 LangChain 构建的许多应用包含多个步骤和多次大语言模型调用。
随着应用变得复杂，了解链或智能体内部的执行情况就尤为重要。
可使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-knowledge-base) 检查执行过程。

通过上面的链接注册后，设置以下环境变量即可开始记录追踪：

```shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

## 创建文档对象 {#create-documents}

LangChain 的 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) 表示一段文本及其元数据。它有三个属性：

* `pageContent`：保存文本内容的字符串。
* `metadata`：包含任意元数据的字典。
* `id`（可选）：标识文档的字符串。

`metadata` 可记录文档来源、与其他文档的关系等信息。单个 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) 通常代表一份较大文档中的一个文本块。

以下代码创建了几个示例文档：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Document } from "@langchain/core/documents";

const documents = [
  new Document({
    pageContent:
      "Dogs are great companions, known for their loyalty and friendliness.",
    metadata: { source: "mammal-pets-doc" },
  }),
  new Document({
    pageContent: "Cats are independent pets that often enjoy their own space.",
    metadata: { source: "mammal-pets-doc" },
  }),
];
```

## 生成嵌入向量 {#generate-embeddings}

向量搜索保存文本对应的数值向量。查询时，将查询转换为相同维数的向量，再通过余弦相似度等指标找到相关文本。

LangChain 支持[多家供应商](https://docs.langchain.com/oss/javascript/integrations/embeddings.md)的嵌入模型。请选择用于将文本转换为数值向量的模型：

> [tab] OpenAI
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/openai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/openai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/openai
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { OpenAIEmbeddings } from "@langchain/openai";
>
> const embeddings = new OpenAIEmbeddings({
>   model: "text-embedding-3-large"
> });
> ```

> [tab] Azure
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/openai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/openai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/openai
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> AZURE_OPENAI_API_INSTANCE_NAME=<YOUR_INSTANCE_NAME>
> AZURE_OPENAI_API_KEY=<YOUR_KEY>
> AZURE_OPENAI_API_VERSION="2024-02-01"
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { AzureOpenAIEmbeddings } from "@langchain/openai";
>
> const embeddings = new AzureOpenAIEmbeddings({
>   azureOpenAIApiEmbeddingsDeploymentName: "text-embedding-ada-002"
> });
> ```

> [tab] AWS
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/aws
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/aws
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/aws
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> BEDROCK_AWS_REGION=your-region
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { BedrockEmbeddings } from "@langchain/aws";
>
> const embeddings = new BedrockEmbeddings({
>   model: "amazon.titan-embed-text-v1"
> });
> ```

> [tab] Gemini Enterprise Agent Platform
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/google-vertexai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/google-vertexai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/google-vertexai
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> GOOGLE_APPLICATION_CREDENTIALS=credentials.json
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { VertexAIEmbeddings } from "@langchain/google-vertexai";
>
> const embeddings = new VertexAIEmbeddings({
>   model: "gemini-embedding-001"
> });
> ```

> [tab] MistralAI
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/mistralai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/mistralai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/mistralai
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> MISTRAL_API_KEY=your-api-key
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { MistralAIEmbeddings } from "@langchain/mistralai";
>
> const embeddings = new MistralAIEmbeddings({
>   model: "mistral-embed"
> });
> ```

> [tab] Cohere
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/cohere
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/cohere
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/cohere
> ```
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> COHERE_API_KEY=your-api-key
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { CohereEmbeddings } from "@langchain/cohere";
>
> const embeddings = new CohereEmbeddings({
>   model: "embed-english-v3.0"
> });
> ```

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const vector1 = await embeddings.embedQuery(documents[0].pageContent);
const vector2 = await embeddings.embedQuery(documents[1].pageContent);

assert vector1.length === vector2.length;
console.log(`Generated vectors of length ${vector1.length}\n`);
console.log(vector1.slice(0, 10));
```

```text wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Generated vectors of length 1536

[-0.008586574345827103, -0.03341241180896759, -0.008936782367527485, -0.0036674530711025, 0.010564599186182022, 0.009598285891115665, -0.028587326407432556, -0.015824200585484505, 0.0030416189692914486, -0.012899317778646946]
```

接下来，将嵌入向量保存到支持高效相似度搜索的向量存储中。

## 选择向量存储 {#select-a-vector-store}

LangChain 的 [`VectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore) 可以将文本和 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) 对象添加到存储中，并按相似度查询。通常使用[嵌入](https://docs.langchain.com/oss/javascript/integrations/embeddings.md)模型初始化 `VectorStore`，由模型把文本转换为数值向量。

LangChain [集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)了多种向量存储。有些由服务商托管，需要凭据；有些运行在独立的本地或第三方基础设施上；还有些在内存中运行，适合轻量任务。请选择一种向量存储：

> [tab] 内存
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/classic
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/classic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/classic
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { MemoryVectorStore } from "@langchain/classic/vectorstores/memory";
>
> const vectorStore = new MemoryVectorStore(embeddings);
> ```

> [tab] MongoDB
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/mongodb
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/mongodb
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/mongodb
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { MongoDBAtlasVectorSearch } from "@langchain/mongodb"
> import { MongoClient } from "mongodb";
>
> const client = new MongoClient(process.env.MONGODB_ATLAS_URI || "");
> const collection = client
>   .db(process.env.MONGODB_ATLAS_DB_NAME)
>   .collection(process.env.MONGODB_ATLAS_COLLECTION_NAME);
>
> const vectorStore = new MongoDBAtlasVectorSearch(embeddings, {
>   collection: collection,
>   indexName: "vector_index",
>   textKey: "text",
>   embeddingKey: "embedding",
> });
> ```

> [tab] Pinecone
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/pinecone
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/pinecone
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/pinecone
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { PineconeStore } from "@langchain/pinecone";
> import { Pinecone as PineconeClient } from "@pinecone-database/pinecone";
>
> const pinecone = new PineconeClient({
>   apiKey: process.env.PINECONE_API_KEY,
> });
> const pineconeIndex = pinecone.Index("your-index-name");
>
> const vectorStore = new PineconeStore(embeddings, {
>   pineconeIndex,
>   maxConcurrency: 5,
> });
> ```

> [tab] Qdrant
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/qdrant
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/qdrant
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/qdrant
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { QdrantVectorStore } from "@langchain/qdrant";
>
> const vectorStore = await QdrantVectorStore.fromExistingCollection(embeddings, {
>   url: process.env.QDRANT_URL,
>   collectionName: "langchainjs-testing",
> });
> ```

> [tab] Redis
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm i @langchain/redis
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/redis
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/redis
> ```
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { RedisVectorStore } from "@langchain/redis";
>
> const vectorStore = new RedisVectorStore(embeddings, {
>   redisClient: client,
>   indexName: "langchainjs-testing",
> });
> ```

## 加载并切分 PDF {#load-and-split-a-pdf}

加载 PDF 的内容，在建立索引前将其切分成更小的文本块。本例使用的是[耐克 2023 年的 10-K 年报样本](https://github.com/langchain-ai/langchain/blob/v0.3/docs/docs/example_data/nke-10k-2023.pdf)。

运行示例前请下载这份 PDF。将 `file_path`（Python）或 `filePath`（JavaScript）设为下载文件的绝对路径，也可以使用相对于工作目录的路径。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { readFileSync } from "node:fs";
import { Document } from "@langchain/core/documents";
import { PDFParse } from "pdf-parse";

// Below is a minimal helper for demonstration purposes.
async function loadPdfPages(filePath: string): Promise<Document[]> {
  const parser = new PDFParse({
    data: new Uint8Array(readFileSync(filePath)),
  });
  try {
    const { pages } = await parser.getText();
    return pages.map(
      (page) =>
        new Document({
          pageContent: page.text,
          metadata: { source: filePath, page: page.num - 1 },
        })
    );
  } finally {
    await parser.destroy();
  }
}

const filePath = "../../data/nke-10k-2023.pdf";
const docs = await loadPdfPages(filePath);
console.log(docs.length);
```

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
107
```

按整页检索往往不够精细。进一步切分页面，可以避免相关段落被周围的文字冲淡。[`RecursiveCharacterTextSplitter`](https://reference.langchain.com/javascript/langchain-textsplitters/RecursiveCharacterTextSplitter) 会递归地按换行符等常见分隔符切分文本，直到每个文本块都达到目标大小。处理一般文本时，推荐使用这个切分器。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

const textSplitter = new RecursiveCharacterTextSplitter({
  chunkSize: 1000,
  chunkOverlap: 200,
});

const allSplits = await textSplitter.splitDocuments(docs);

console.log(allSplits.length);
```

```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
516
```

## 为文档建立索引 {#index-documents}

将文本块存入向量存储并建立索引：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
await vectorStore.addDocuments(allSplits);
```

大多数向量存储集成也支持连接已有存储，例如提供客户端或索引名称。详见各个[集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)的文档。

## 查询向量存储 {#query-the-vector-store}

将文档添加到 [`VectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore) 后，可以用以下方式查询：

* 同步或异步查询
* 按字符串或按向量查询
* 返回或不返回相似度分数
* 按相似度或[最大边际相关性](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore/maxMarginalRelevanceSearch)查询（在相似度和多样性之间取得平衡）

这些方法通常返回由 [`Document`](https://reference.langchain.com/javascript/langchain-core/documents/Document) 对象组成的列表。

### 按字符串搜索 {#search-by-string}

嵌入模型将文本映射为稠密向量，含义相近的文本在向量空间中也相距较近。因此，可以直接传入自然语言问题来检索相关段落：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const results1 = await vectorStore.similaritySearch(
  "When was Nike incorporated?"
);

console.log(results1[0]);
```

```javascript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Document {
    pageContent: 'direct to consumer operations sell products...',
    metadata: {'page': 4, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 3125}
}
```

### 返回分数 {#return-scores}

查询可以在返回文档的同时返回相似度分数。分数的含义因供应商而异。本例使用的是距离指标，距离越小，相似度越高：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const results2 = await vectorStore.similaritySearchWithScore(
  "What was Nike's revenue in 2023?"
);

console.log(results2[0]);
```

```javascript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Score: 0.23699893057346344

Document {
    pageContent: 'Table of Contents...',
    metadata: {'page': 35, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0}
}
```

### 按向量搜索 {#search-by-vector}

也可以自己生成查询的嵌入向量，再用得到的向量搜索：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const embedding = await embeddings.embedQuery(
  "How were Nike's margins impacted in 2023?"
);

const results3 = await vectorStore.similaritySearchVectorWithScore(
  embedding,
  1
);

console.log(results3[0]);
```

```javascript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
Document {
    pageContent: 'FISCAL 2023 COMPARED TO FISCAL 2022...',
    metadata: {
        'page': 36,
        'source': '../example_data/nke-10k-2023.pdf',
        'start_index': 0
    }
}
```

了解更多：

* [API 参考](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore)
* [各集成的文档](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)

## 使用检索器 {#use-retrievers}

LangChain 的 [`VectorStore`](https://reference.langchain.com/javascript/langchain-core/vectorstores/VectorStore) 对象并不继承 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。[检索器](https://reference.langchain.com/javascript/langchain-core/retrievers/BaseRetriever)则属于 Runnable，支持同步和异步的 `invoke`、`batch` 等标准方法。

可以从向量存储构建检索器，也可以用检索器封装外部 API 等非向量数据源。

下面的 TypeScript 示例通过 `asRetriever` 返回 [`VectorStoreRetriever`](https://reference.langchain.com/python/langchain-core/vectorstores/base/VectorStoreRetriever)，用 `searchType` 和 `searchKwargs` 选择底层搜索方式并传入参数。原文的 `as_retriever`、`search_type` 和 `search_kwargs` 是 Python 写法。可以这样复现前面的示例：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const retriever = vectorStore.asRetriever({
  searchType: "mmr",
  searchKwargs: {
    fetchK: 1,
  },
});

await retriever.batch([
  "When was Nike incorporated?",
  "What was Nike's revenue in 2023?",
]);
```

```javascript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[
    [Document {
        metadata: {'page': 4, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 3125},
        pageContent: 'direct to consumer operations sell products...',
    }],
    [Document {
        metadata: {'page': 3, 'source': '../example_data/nke-10k-2023.pdf', 'start_index': 0},
        pageContent: 'Table of Contents...',
    }],
]
```

检索器还可以用于[检索增强生成（RAG）](https://docs.langchain.com/oss/javascript/deepagents/retrieval.md)等更复杂的应用。RAG 将问题和检索到的上下文一同放入提示词，再交给大语言模型。若想进一步了解如何构建此类应用，请参阅 [RAG 教程](https://docs.langchain.com/oss/javascript/deepagents/rag.md)。

## 后续步骤 {#next-steps}

现在，你已经了解了如何为 PDF 文档构建语义搜索引擎。

更多参考资料：

* [可用的嵌入集成](https://docs.langchain.com/oss/javascript/integrations/embeddings.md)
* [可用的向量存储集成](https://docs.langchain.com/oss/javascript/integrations/vectorstores.md)

进一步了解 RAG：

* [检索概览](https://docs.langchain.com/oss/javascript/deepagents/retrieval.md)
* [使用 Deep Agents 实现 RAG](https://docs.langchain.com/oss/javascript/deepagents/rag.md)
* [评估 RAG 应用](https://docs.langchain.com/langsmith/evaluate-rag-tutorial.md)

***

将[这些文档](https://docs.langchain.com/use-these-docs.md)通过 MCP 接入你常用的智能体，即可实时查阅。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/knowledge-base.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
