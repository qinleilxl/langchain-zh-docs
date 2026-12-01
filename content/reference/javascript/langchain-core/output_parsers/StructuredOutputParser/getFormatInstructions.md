---
title: getFormatInstructions
kind: method
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser/getFormatInstructions
descriptionZh: "获取描述 JSON 输出格式的 Markdown 代码片段。"
status: translated
qualifiedName: "@langchain/core/output_parsers/StructuredOutputParser/getFormatInstructions"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L87
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getFormatInstructions

> [`StructuredOutputParser`](https://reference.langchain.com/javascript/langchain-core/output_parsers/StructuredOutputParser) 的方法。自 v1.4 起提供。

返回一个 Markdown 代码片段，其中的 JSON 对象按模式指定的格式编写。

## 签名 {#signature}

```typescript
getFormatInstructions(): string
```

## 返回值 {#returns}

`string`。包含按模式格式化的 JSON 对象的 Markdown 代码片段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/structured.ts#L87)
