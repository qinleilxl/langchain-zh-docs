---
title: "Node"
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Node
descriptionZh: 表示 Runnable 图中的一个节点。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Node"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L72
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Node

> `@langchain/core/runnables/graph` 接口。自 v1.4 起提供。

表示 Runnable 图中的一个节点。

## 签名 {#signature}

```typescript
interface Node {
  id: string;
  name: string;
  data: RunnableIOSchema | RunnableInterface;
  metadata?: Record<string, any>;
}
```

## 属性 {#properties}

### `data` {#member-data-0}

类型：`RunnableIOSchema | RunnableInterface`。节点对应的 Runnable 或输入输出 schema。

### `id` {#member-id-1}

类型：`string`。节点标识符。边的起点和终点使用此 ID。

### `metadata` {#member-metadata-2}

类型：`Record<string, any>`。可选的节点元数据。

### `name` {#member-name-3}

类型：`string`。用于展示的节点名称。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L72)
