---
title: "extend"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/extend
descriptionZh: 将另一个图的全部节点和边添加到当前图。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/extend"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L159
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# extend

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

将另一个图的全部节点和边添加到当前图。

此方法不检查重复项，也不会自动连接两个图。提供前缀时，导入的节点 ID 和边的端点 ID 会加上该前缀。若导入节点的 ID 全部是 UUID，则忽略前缀。

## 签名 {#signature}

```typescript
extend(
  graph: Graph,
  prefix: string = ""
): ({ id: string; data: Node["data"] } | undefined)[]
```

## 参数 {#parameters}

### `graph` {#graph}

类型：`Graph`。要添加的图。必填。

### `prefix` {#prefix}

类型：`string`。可选的 ID 前缀，默认值为 `""`。

## 返回值 {#returns}

数组中的两项依次对应导入图的起点和终点。每一项是包含 `id` 和 `data` 的对象；没有唯一的起点或终点时，对应项为 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L159)
