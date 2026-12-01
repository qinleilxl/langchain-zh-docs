---
title: "drawMermaid"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/drawMermaid
descriptionZh: 将图转换成 Mermaid 流程图语法。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/drawMermaid"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L242
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# drawMermaid

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

将图转换成 Mermaid 流程图语法。

生成文本前会调用 `reid()`，尽可能使用可读的节点名作为标识。根据唯一的起点和终点设置对应的样式。

## 签名 {#signature}

```typescript
drawMermaid(params?: {
  withStyles?: boolean;
  curveStyle?: string;
  nodeColors?: Record<string, string>;
  wrapLabelNWords?: number;
}): string
```

## 参数 {#parameters}

### `params` {#params}

类型：`object`。可选的绘图设置。

- `withStyles`：是否包含样式声明。
- `curveStyle`：连接线的曲线样式。
- `nodeColors`：节点样式，可分别为 `default`、`first` 和 `last` 设置。
- `wrapLabelNWords`：按指定的单词数折行显示标签。

## 返回值 {#returns}

`string`。生成的 Mermaid 流程图文本。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L242)
