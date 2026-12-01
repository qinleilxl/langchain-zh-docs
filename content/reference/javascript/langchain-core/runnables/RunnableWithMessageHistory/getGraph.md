---
title: getGraph
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/getGraph
descriptionZh: 返回描述此 Runnable 结构的图。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/getGraph"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L588
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getGraph

> `RunnableWithMessageHistory` 继承的 [`Runnable.getGraph`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/getGraph) 方法。自 v1.4 起提供。

返回描述此 Runnable 结构的图。

默认图包含输入、Runnable、输出三个节点，按执行顺序以有向边连接。输入和输出节点目前使用 `z.any()` 作为 schema。

## 签名 {#signature}

```typescript
getGraph(_?: RunnableConfig<Record<string, any>>): Graph
```

## 参数 {#parameters}

### `_` {#_}

类型：`RunnableConfig<Record<string, any>>`。可选。基础实现不读取该参数。

## 返回值 {#returns}

`Graph`。返回由 [`Graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph) 表示的结构图。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L588)
