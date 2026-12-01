---
title: "lastNode"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/lastNode
descriptionZh: 查找图中唯一没有出边的节点。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/lastNode"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L151
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lastNode

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

查找图中唯一没有出边的节点。

这个节点是绘图时的终点。不依赖节点插入顺序。

## 签名 {#signature}

```typescript
lastNode(): Node | undefined
```

## 返回值 {#returns}

`Node | undefined`。没有符合条件的节点，或符合条件的节点不止一个时，返回 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L151)
