---
title: DirectToolOutput
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/DirectToolOutput
descriptionZh: 为可以从自定义工具直接返回的对象提供标记。
status: translated
qualifiedName: "@langchain/core/messages/tool/DirectToolOutput"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L37
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# DirectToolOutput

> `@langchain/core/messages` 接口。自 v1.4 起提供。

为可以从自定义工具直接返回的对象提供标记。

如果通过 [`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/ToolCall) 调用自定义 `BaseTool`，没有此标记的返回值会被转换为字符串，再封装进 [`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/ToolMessage)。[`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/isDirectToolOutput) 可以辨认带此标记的对象。

## 签名 {#signature}

```typescript
export interface DirectToolOutput {
  readonly lc_direct_tool_output: true;
}
```

## 属性 {#properties}

### `lc_direct_tool_output` {#member-lc_direct_tool_output-0}

类型：`true`。必填，只读。值必须为字面量 `true`，用于保留对象本身作为工具输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L37)
