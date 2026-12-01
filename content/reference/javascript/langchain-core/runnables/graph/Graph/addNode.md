---
title: "addNode"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/addNode
descriptionZh: 以 Runnable 或输入输出 schema 为数据，在图中添加节点。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/addNode"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L95
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# addNode

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

以 Runnable 或输入输出 schema 为数据，在图中添加节点。

未传入 ID 时生成 UUID。显式传入的 ID 已存在时抛出异常。节点名称优先用非 UUID 的显式 ID；否则从 Runnable 的名称或 schema 的名称推导。

## 签名 {#signature}

```typescript
addNode(
  data: RunnableInterface | RunnableIOSchema,
  id?: string,
  metadata?: Record<string, any>
): Node
```

## 参数 {#parameters}

### `data` {#data}

类型：`RunnableInterface | RunnableIOSchema`。节点对应的 Runnable 或输入输出 schema。必填。

### `id` {#id}

类型：`string`。可选的节点 ID。

### `metadata` {#metadata}

类型：`Record<string, any>`。可选的节点元数据。

## 返回值 {#returns}

`Node`。新添加的节点。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L95)
