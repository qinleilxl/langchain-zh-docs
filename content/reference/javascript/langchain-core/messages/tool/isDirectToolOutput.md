---
title: isDirectToolOutput
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/tool/isDirectToolOutput
descriptionZh: 判断一个值是否带有可直接返回的工具输出标记。
status: translated
qualifiedName: "@langchain/core/messages/tool/isDirectToolOutput"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L41
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isDirectToolOutput

这是 `@langchain/core/messages/tool` 中的导出，也可从 [`isDirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/isDirectToolOutput) 所在的 `@langchain/core/messages` 入口导入。

检查传入值是否为非空对象，以及它的 `lc_direct_tool_output` 是否严格等于 `true`。这个标记表示工具可直接返回该对象。

## 签名 {#signature}

```typescript
isDirectToolOutput(x: unknown): x is DirectToolOutput
```

## 参数 {#parameters}

### `x` {#x}

类型：`unknown`。必填。要检查的值。

## 返回值 {#returns}

`x is DirectToolOutput`。对象带有对应标记时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/tool.ts#L41)
