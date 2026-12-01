---
title: drawMermaid
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/drawMermaid
descriptionZh: "用 Mermaid 语法描述智能体工作流程图。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/drawMermaid"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L1579
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

用 Mermaid 语法描述智能体工作流程图。

## 签名 {#signature}

```typescript
async drawMermaid(params?: {
  withStyles?: boolean;
  curveStyle?: string;
  nodeColors?: Record<string, string>;
  wrapLabelNWords?: number;
  backgroundColor?: string;
}): Promise<string>;
```

可以将返回文本交给支持 Mermaid 的文档或应用渲染。

## 参数 {#parameters}

### `params` {#params}

可选。可在对象中设置以下展示参数：

- `withStyles`：是否包含图形样式。
- `curveStyle`：连线使用的曲线样式。
- `nodeColors`：自定义节点配色。
- `wrapLabelNWords`：按指定的单词数对节点标签换行。
- `backgroundColor`：背景颜色。

## 返回值 {#returns}

返回解析为 Mermaid 图文本的 `Promise<string>`。

