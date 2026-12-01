---
title: "runnables/graph"
kind: module
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph
descriptionZh: 导出用于表示和绘制 Runnable 结构图的 Graph 类及 Node、Edge 接口。
status: translated
qualifiedName: "@langchain/core/runnables/graph"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# runnables/graph

> `@langchain/core/runnables/graph` 模块。自 v1.4 起提供。

导出用于表示和绘制 Runnable 结构图的 Graph 类及 Node、Edge 接口。

## 导入 {#signature}

```typescript
import { ... } from "@langchain/core/runnables/graph";
```

## 类 {#classes}

### [`Graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph) {#member-Graph-0}

表示由节点和有向边组成的图。

## 接口 {#interfaces}

### [`Edge`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Edge) {#member-Edge-0}

图中的一条有向边，记录起点和终点。

### [`Node`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Node) {#member-Node-1}

图中的一个节点，数据为 Runnable 或输入输出 schema。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L1)
