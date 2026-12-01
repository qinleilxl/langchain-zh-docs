---
title: getModelContextSize
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelContextSize
descriptionZh: "获取指定模型的上下文窗口大小，即最大输入 token 数。"
status: translated
qualifiedName: "@langchain/core/language_models/base/getModelContextSize"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L81
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getModelContextSize

> `@langchain/core/language_models/base` 中的函数。自 v1.4 起提供。

获取指定模型的上下文窗口大小，即最大输入 token 数。

上下文窗口大小来自官方模型文档：

- [OpenAI](https://platform.openai.com/docs/models)
- [Anthropic](https://docs.anthropic.com/claude/docs/models-overview)
- [Google](https://ai.google.dev/gemini/docs/models/gemini)

## 签名 {#signature}

```typescript
getModelContextSize(modelName: string): number
```

## 参数 {#parameters}

### `modelName` {#modelName}

类型：`string`。必填。模型名称。

## 返回值 {#returns}

`number`。模型上下文窗口大小（以 token 计）。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L81)
