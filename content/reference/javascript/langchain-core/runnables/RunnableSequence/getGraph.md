---
title: getGraph
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableSequence/getGraph
descriptionZh: 获取包含序列中各步骤的结构图。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableSequence/getGraph"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2189
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getGraph

> `RunnableSequence` 的方法。自 v1.4 起提供。

获取包含序列中各步骤的结构图。

为各步骤调用 `getGraph()`，将相邻步骤之间可省略的输入和输出节点裁去，再连接流程图。某步骤没有唯一的起点时抛出异常。

## 签名 {#signature}

```typescript
getGraph(config?: RunnableConfig<Record<string, any>>): Graph
```

## 参数 {#parameters}

### `config` {#config}

类型：`RunnableConfig<Record<string, any>>`。可选。生成图时传给各步骤的配置。

## 返回值 {#returns}

[`Graph`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph)。返回包含各步骤的图。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2189)
