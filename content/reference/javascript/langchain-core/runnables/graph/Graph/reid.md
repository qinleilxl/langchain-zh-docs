---
title: "reid"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/reid
descriptionZh: 返回一个新图，尽可能用唯一且可读的名称重新标记节点。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/reid"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L209
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# reid

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

返回一个新图，尽可能用唯一且可读的名称重新标记节点。

只有原 ID 是 UUID 且节点名在图中唯一时，才用名称替换该 ID。新图的边同时更新端点 ID，原图不变。

## 签名 {#signature}

```typescript
reid(): Graph
```

## 返回值 {#returns}

`Graph`。重新标记节点后的图。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L209)
