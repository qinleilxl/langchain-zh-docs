---
title: drawMermaidPng
kind: method
source: https://reference.langchain.com/javascript/langchain/browser/ReactAgent/drawMermaidPng
descriptionZh: "将智能体工作流程图渲染为 PNG 图像。"
status: translated
qualifiedName: "langchain/browser/ReactAgent/drawMermaidPng"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/ReactAgent.ts#L1555
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

将智能体工作流程图渲染为 PNG 图像。

## 签名 {#signature}

```typescript
async drawMermaidPng(params?: {
  withStyles?: boolean;
  curveStyle?: string;
  nodeColors?: Record<string, string>;
  wrapLabelNWords?: number;
  backgroundColor?: string;
}): Promise<Uint8Array<ArrayBuffer>>;
```

此方法返回 PNG 字节数组，适合交给文件写入或图像显示代码处理。

## 参数 {#parameters}

### `params` {#params}

可选。可在对象中设置以下展示参数：

- `withStyles`：是否包含图形样式。
- `curveStyle`：连线使用的曲线样式。
- `nodeColors`：自定义节点配色。
- `wrapLabelNWords`：按指定的单词数对节点标签换行。
- `backgroundColor`：背景颜色。

## 返回值 {#returns}

返回解析为 PNG 字节数组的 `Promise<Uint8Array<ArrayBuffer>>`。

