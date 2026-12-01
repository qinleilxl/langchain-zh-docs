---
title: document_loaders/langsmith
kind: module
source: https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith
descriptionZh: "从 LangSmith 数据集加载示例并转换成 LangChain 文档。"
status: translated
qualifiedName: "@langchain/core/document_loaders/langsmith"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/document_loaders/langsmith.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`LangSmithLoader` 让 LangChain 文档加载流程可以读取 LangSmith 数据集中的示例。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/document_loaders/langsmith";
```

## 类 {#classes}

### [`LangSmithLoader`](https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith/LangSmithLoader) {#member-LangSmithLoader-0}

与 LangSmith 集成的文档加载器。

#### [构造参数](https://api.js.langchain.com/interfaces/_langchain_core.document_loaders_langsmith.LangSmithLoaderFields.html) {#constructor-args}

**加载示例**

```typescript
import { LangSmithLoader } from '@langchain/core/document_loaders/langsmith';
import { Client } from 'langsmith';

const langSmithClient = new Client({
  apiKey: process.env.LANGSMITH_API_KEY,
})

const loader = new LangSmithLoader({
  datasetId: "9a3b36f7-b308-40a5-9b46-6613853b6330",
  limit: 1,
});

const docs = await loader.load();
```

```text
[
  {
    pageContent: '{\n  "input_key_str": "string",\n  "input_key_bool": true\n}',
    metadata: {
      id: '8523d9e9-c123-4b23-9b46-21021nds289e',
      created_at: '2024-08-19T17:09:14.806441+00:00',
      modified_at: '2024-08-19T17:09:14.806441+00:00',
      name: '#8517 @ brace-test-dataset',
      dataset_id: '9a3b36f7-b308-40a5-9b46-6613853b6330',
      source_run_id: null,
      metadata: [Object],
      inputs: [Object],
      outputs: [Object]
    }
  }
]
```

## 接口 {#interfaces}

### [`LangSmithLoaderFields`](https://reference.langchain.com/javascript/langchain-core/document_loaders/langsmith/LangSmithLoaderFields) {#member-LangSmithLoaderFields-0}

创建 `LangSmithLoader` 时使用的字段，例如数据集 ID 和加载数量上限。
