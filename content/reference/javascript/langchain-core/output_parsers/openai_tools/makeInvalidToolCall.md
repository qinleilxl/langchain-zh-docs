---
title: makeInvalidToolCall
kind: function
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/openai_tools/makeInvalidToolCall
descriptionZh: "由原始调用和可选错误消息构造无效工具调用记录。"
status: translated
qualifiedName: "@langchain/core/output_parsers/openai_tools/makeInvalidToolCall"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L107
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# makeInvalidToolCall

> `@langchain/core/output_parsers/openai_tools` 函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
makeInvalidToolCall(rawToolCall: Record<string, any>, errorMsg?: string): InvalidToolCall
```

## 参数 {#parameters}

### `rawToolCall` {#rawToolCall}

类型：`Record<string, any>`。必填。原始工具调用。

### `errorMsg` {#errorMsg}

类型：`string`。可选。可选的解析错误消息。

## 返回值 {#returns}

`InvalidToolCall`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/openai_tools/json_output_tools_parsers.ts#L107)
