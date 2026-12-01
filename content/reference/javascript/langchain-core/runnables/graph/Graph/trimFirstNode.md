---
title: "trimFirstNode"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/trimFirstNode
descriptionZh: 在移除后仍有唯一新起点的前提下，移除当前起点。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/trimFirstNode"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L191
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# trimFirstNode

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

在移除后仍有唯一新起点的前提下，移除当前起点。

没有唯一的起点，或忽略该节点后找不到唯一的新起点时，保留原图。成功移除时，关联的边也一并删除。

## 签名 {#signature}

```typescript
trimFirstNode(): void
```

## 返回值 {#returns}

`void`。满足条件时原地更新当前图。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L191)
