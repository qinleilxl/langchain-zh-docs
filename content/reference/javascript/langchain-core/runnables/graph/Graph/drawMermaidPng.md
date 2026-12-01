---
title: "drawMermaidPng"
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/drawMermaidPng
descriptionZh: 把图渲染为 PNG 图片。
status: translated
qualifiedName: "@langchain/core/runnables/graph/Graph/drawMermaidPng"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L273
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# drawMermaidPng

> `@langchain/core/runnables/graph` 方法。自 v1.4 起提供。

把图渲染为 PNG 图片。

先用 `drawMermaid()` 生成流程图，再把编码后的图提交给 Mermaid.INK 渲染。图中如有不应发往第三方服务的信息，请只使用 `drawMermaid()` 获取文本，再在本地渲染。

## 签名 {#signature}

```typescript
drawMermaidPng(params?: {
  withStyles?: boolean;
  curveStyle?: string;
  nodeColors?: Record<string, string>;
  wrapLabelNWords?: number;
  backgroundColor?: string;
}): Promise<Blob>
```

## 参数 {#parameters}

### `params` {#params}

类型：`object`。可选。接受 [`drawMermaid()`](https://reference.langchain.com/javascript/langchain-core/runnables/graph/Graph/drawMermaid#params) 的绘图设置，还可通过 `backgroundColor` 指定背景色，默认值为 `"white"`。

## 返回值 {#returns}

`Promise<Blob>`。解析为 PNG 图片数据；远程渲染失败时拒绝。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/graph.ts#L273)
