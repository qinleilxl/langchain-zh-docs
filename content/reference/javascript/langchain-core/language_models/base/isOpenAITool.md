---
title: isOpenAITool
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/isOpenAITool
descriptionZh: "判断输入是否符合 OpenAI 的工具定义。"
status: translated
qualifiedName: "@langchain/core/language_models/base/isOpenAITool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L177
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isOpenAITool

> `@langchain/core/language_models/base` 中的函数。自 v1.4 起提供。

判断输入是否符合 OpenAI 的工具定义。

## 签名 {#signature}

```typescript
isOpenAITool(tool: unknown): tool is ToolDefinition
```

## 参数 {#parameters}

### `tool` {#tool}

类型：`unknown`。必填。待检查的输入。

## 返回值 {#returns}

`tool is ToolDefinition`。如果输入符合 OpenAI 函数工具的定义则返回 `true`，否则返回 `false`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L177)
