---
title: FunctionDefinition
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/language_models/base/FunctionDefinition
descriptionZh: "描述可供模型调用的函数。"
status: translated
qualifiedName: "@langchain/core/language_models/base/FunctionDefinition"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L332
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# FunctionDefinition

> `@langchain/core/language_models/base` 中的接口。自 v1.4 起提供。

描述可供模型调用的函数。

## 签名 {#signature}

```typescript
interface FunctionDefinition
```

## 属性 {#properties}

### `description` {#member-description-0}

类型：`string`。

描述该函数的用途，帮助模型选择何时以及如何调用函数。

### `name` {#member-name-1}

类型：`string`。

待调用函数的名称。只允许英文字母（大小写均可）、数字、下划线和连字符，最长 64 个字符。

### `parameters` {#member-parameters-2}

类型：`Record<string, unknown> | JsonSchema7Type`。

用 JSON Schema 对象描述函数接受的参数。示例见 [OpenAI 函数调用指南](https://platform.openai.com/docs/guides/gpt/function-calling)，格式说明见 [JSON Schema 参考](https://json-schema.org/understanding-json-schema/)；若函数不接收任何参数，填写 `{"type": "object", "properties": {}}`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L332)
