---
title: "Edge"
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Edge
descriptionZh: 表示 Runnable 图中的一条有向边。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Edge"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L65
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Edge

> `@langchain/core/runnables/graph` 接口。自 v1.4 起提供。

表示 Runnable 图中的一条有向边。

## 签名 {#signature}

```typescript
interface Edge {
  source: string;
  target: string;
  data?: string;
  conditional?: boolean;
}
```

## 属性 {#properties}

### `conditional` {#member-conditional-0}

类型：`boolean`。可选。标识这条边是否为条件边。

### `data` {#member-data-1}

类型：`string`。可选的边标签。

### `source` {#member-source-2}

类型：`string`。源节点 ID。

### `target` {#member-target-3}

类型：`string`。目标节点 ID。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L65)
