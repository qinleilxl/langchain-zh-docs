---
title: getModelNameForTiktoken
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/getModelNameForTiktoken
descriptionZh: "将模型名称转换为 Tiktoken 识别的模型标识。"
status: translated
qualifiedName: "@langchain/core/language_models/base/getModelNameForTiktoken"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L33
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getModelNameForTiktoken

> `@langchain/core/language_models/base` 中的函数。自 v1.4 起提供。

将模型名称转换为 Tiktoken 识别的模型标识。

## 签名 {#signature}

```typescript
getModelNameForTiktoken(modelName: string): TiktokenModel
```

## 参数 {#parameters}

### `modelName` {#modelName}

类型：`string`。必填。要转换的模型名称。

## 返回值 {#returns}

`TiktokenModel`。Tiktoken 识别的模型标识。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L33)
