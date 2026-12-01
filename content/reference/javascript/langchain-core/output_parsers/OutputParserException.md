---
title: OutputParserException
kind: class
source: https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException
descriptionZh: "当输出解析器遇到解析错误时抛出的异常。"
status: translated
qualifiedName: "@langchain/core/output_parsers/OutputParserException"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-16
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L170
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# OutputParserException

> `@langchain/core/output_parsers` 类。自 v1.4 起提供。

输出解析器应抛出这个异常来表示解析失败。它把解析错误与解析器内部的其他代码错误或执行错误区分开来。调用方可以单独捕获 `OutputParserException` 并处理，以尝试修正解析问题；其他错误仍会向外抛出。

## 签名 {#signature}

```typescript
class OutputParserException
```

## 基类 {#bases}

`Error`

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException/constructor) {#member-constructor-0}

返回类型：`OutputParserException`。

## 属性 {#properties}

### `cause` {#member-cause-0}

类型：`unknown`。底层错误的原因。官网这里显示的说明提到的是另一类错误 `ContextOverflowError`，并非本类的行为。

### `llmOutput` {#member-llmOutput-1}

类型：`string`。触发异常的模型输出。源码中可选。

### `message` {#member-message-2}

类型：`string`。面向读者的错误消息。

### `name` {#member-name-3}

类型：`string`。

### `observation` {#member-observation-4}

类型：`string`。可交给模型、帮助它修正输出的错误说明。源码中可选。

### `sendToLLM` {#member-sendToLLM-5}

类型：`boolean`。是否把错误说明和模型输出传回智能体。

### `stack` {#member-stack-6}

类型：`string`。

### `stackTraceLimit` {#member-stackTraceLimit-7}

类型：`number`。

## 方法 {#methods}

### [`captureStackTrace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException/captureStackTrace) {#member-captureStackTrace-0}

### [`prepareStackTrace`](https://reference.langchain.com/javascript/langchain-core/output_parsers/OutputParserException/prepareStackTrace) {#member-prepareStackTrace-1}

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/output_parsers/base.ts#L170)
