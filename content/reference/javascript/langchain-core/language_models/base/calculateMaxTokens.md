---
title: calculateMaxTokens
kind: function
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/calculateMaxTokens
descriptionZh: "估算指定模型在处理给定提示后还能使用多少 token。"
status: translated
qualifiedName: "@langchain/core/language_models/base/calculateMaxTokens"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L198
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# calculateMaxTokens

> `@langchain/core/language_models/base` 中的函数。自 v1.4 起提供。

估算指定模型在处理给定提示后还能使用多少 token。

## 签名 {#signature}

```typescript
calculateMaxTokens(__namedParameters: CalculateMaxTokenProps): Promise<number>
```

## 参数 {#parameters}

### `__namedParameters` {#__namedParameters}

类型：`CalculateMaxTokenProps`。必填。包含提示 `prompt` 和模型名 `modelName` 的参数对象。

## 返回值 {#returns}

`Promise<number>`。模型的上下文长度减去提示所占的 token 数。如果 Tiktoken 编码失败，按约每四个字符一个 token 向上取整估算提示长度。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L198)
