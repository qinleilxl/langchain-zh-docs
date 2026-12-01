---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException/constructor
descriptionZh: "创建输出解析异常。"
status: translated
qualifiedName: "@langchain/core/output_parsers/OutputParserException/constructor"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L177
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`OutputParserException`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException) 的构造函数。自 v1.4 起提供。

## 签名 {#signature}

```typescript
constructor(message: string, llmOutput?: string, observation?: string, sendToLLM: boolean = false): OutputParserException
```

## 参数 {#parameters}

### `message` {#message}

类型：`string`。必填。面向读者的错误消息。

### `llmOutput` {#llmOutput}

类型：`string`。可选。触发异常的 LLM 输出。

### `observation` {#observation}

类型：`string`。可选。可交给模型、帮助它修正输出的错误说明。

### `sendToLLM` {#sendToLLM}

类型：`boolean`。可选。是否将说明和 LLM 输出传回智能体。默认值：`false`。

## 返回值 {#returns}

`OutputParserException`

## 实现说明

按固定版本源码，如果 `sendToLLM` 为 `true`，则必须同时提供 `observation` 和 `llmOutput`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L177)
