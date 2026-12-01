---
title: FunctionCall
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/FunctionCall
descriptionZh: 表示模型请求调用的函数名称和 JSON 格式参数。
status: translated
qualifiedName: "@langchain/core/messages/FunctionCall"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L54
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# FunctionCall

> `@langchain/core/messages` 接口。自 v1.4 起提供。

表示模型请求调用的函数名称和 JSON 格式参数。

此接口保留旧版的函数调用格式，例如 [`OpenAIToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/OpenAIToolCall) 中的 `function` 字段。

## 签名 {#signature}

```typescript
export interface FunctionCall {
  arguments: string;
  name: string;
}
```

## 属性 {#properties}

### `arguments` {#member-arguments-0}

类型：`string`。必填。模型生成的 JSON 参数字符串。模型可能生成无效 JSON 或 schema 中未定义的参数，调用函数前应解析并校验。

### `name` {#member-name-1}

类型：`string`。必填。要调用的函数名称。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L54)
