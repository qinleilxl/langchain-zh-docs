---
title: defaultTextSplitter
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/defaultTextSplitter
descriptionZh: 按换行符拆分文本，并保留分隔符。
status: translated
qualifiedName: "@langchain/core/messages/defaultTextSplitter"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L1098
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# defaultTextSplitter

这是 `trimMessages` 默认使用的文本拆分函数。它按换行符 `\n` 拆分文本，并将分隔符保留在前一个片段中。按顺序拼接结果即可恢复原文。

## 签名 {#signature}

```typescript
defaultTextSplitter(text: string): Promise<string[]>
```

## 参数 {#parameters}

### `text` {#text}

类型：`string`。必填。要拆分的文本。

## 返回值 {#returns}

`Promise<string[]>`。解析为按原顺序排列的文本片段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/transformers.ts#L1098)
