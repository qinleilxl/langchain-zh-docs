---
title: "addEdge"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/addEdge
descriptionZh: 添加一条从源节点指向目标节点的边。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/addEdge"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L125
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# addEdge

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

添加一条从源节点指向目标节点的边。

两个节点都必须已在图中。此方法将新边追加到 `edges` 并返回该边；源节点或目标节点不存在时抛出异常。

## 签名 {#signature}

```typescript
addEdge(source: Node, target: Node, data?: string, conditional?: boolean): Edge
```

## 参数 {#parameters}

### `source` {#source}

类型：`Node`。源节点。必填。

### `target` {#target}

类型：`Node`。目标节点。必填。

### `data` {#data}

类型：`string`。可选的边标签。

### `conditional` {#conditional}

类型：`boolean`。可选。标识这条边是否为条件边。

## 返回值 {#returns}

`Edge`。新添加的边。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L125)
