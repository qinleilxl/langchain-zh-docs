---
title: "removeNode"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/removeNode
descriptionZh: 从图中移除指定节点及其关联的所有边。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/removeNode"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L115
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# removeNode

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

从图中移除指定节点及其关联的所有边。

按 `node.id` 删除节点，并滤除以该 ID 为起点或终点的边。

## 签名 {#signature}

```typescript
removeNode(node: Node): void
```

## 参数 {#parameters}

### `node` {#node}

类型：`Node`。要移除的节点。必填。

## 返回值 {#returns}

`void`。原地更新当前图。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L115)
