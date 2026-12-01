---
title: "Graph"
kind: class
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph
descriptionZh: 表示 Runnable 的结构图，提供节点和边操作、序列化及 Mermaid 可视化。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L53
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Graph

> `@langchain/core/runnables/graph` 类。自 v1.4 起提供。

表示 Runnable 的结构图，提供节点和边操作、序列化及 Mermaid 可视化。

图由 [`Node`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Node) 和 [`Edge`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Edge) 组成。它可转为可序列化的对象，也可输出 Mermaid 流程图。

## 签名 {#signature}

```typescript
class Graph
```

## 构造函数 {#constructors}

### `constructor()` {#member-constructor-0}

```typescript
constructor(params?: { nodes: Record<string, Node>; edges: Edge[] })
```

可通过 `params` 提供节点映射和边数组；省略时创建空图。

## 属性 {#properties}

### `edges` {#member-edges-0}

类型：`Edge[]`。图中的有向边。

### `nodes` {#member-nodes-1}

类型：`Record<string, Node>`。以节点 ID 为键的节点映射。

## 方法 {#methods}

### [`addEdge`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/addEdge) {#member-addEdge-0}

添加一条从源节点指向目标节点的边。

### [`addNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/addNode) {#member-addNode-1}

以 Runnable 或输入输出 schema 为数据，在图中添加节点。

### [`drawMermaid`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/drawMermaid) {#member-drawMermaid-2}

将图转换成 Mermaid 流程图语法。

### [`drawMermaidPng`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/drawMermaidPng) {#member-drawMermaidPng-3}

把图渲染为 PNG 图片。

### [`extend`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/extend) {#member-extend-4}

将另一个图的全部节点和边添加到当前图。

### [`firstNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/firstNode) {#member-firstNode-5}

查找图中唯一没有入边的节点。

### [`lastNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/lastNode) {#member-lastNode-6}

查找图中唯一没有出边的节点。

### [`reid`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/reid) {#member-reid-7}

返回一个新图，尽可能用唯一且可读的名称重新标记节点。

### [`removeNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/removeNode) {#member-removeNode-8}

从图中移除指定节点及其关联的所有边。

### [`toJSON`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/toJSON) {#member-toJSON-9}

将图转换为可序列化为 JSON 的对象。

### [`trimFirstNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/trimFirstNode) {#member-trimFirstNode-10}

在移除后仍有唯一新起点的前提下，移除当前起点。

### [`trimLastNode`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/trimLastNode) {#member-trimLastNode-11}

在移除后仍有唯一新终点的前提下，移除当前终点。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L53)
