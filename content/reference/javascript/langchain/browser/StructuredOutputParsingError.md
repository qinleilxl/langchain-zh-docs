---
title: StructuredOutputParsingError
kind: class
source: https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError
descriptionZh: "结构化输出工具调用的参数无法按模式解析时抛出此错误。"
status: translated
qualifiedName: "langchain/browser/StructuredOutputParsingError"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/errors.ts#L37
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

结构化输出工具调用的参数无法按模式解析时抛出此错误。

## 签名 {#signature}

```typescript
export class StructuredOutputParsingError extends Error
```

**说明：** 英文参考页误用了其他类型的说明来描述继承的 `cause`、`message` 和 `name` 属性。此处以源码为准。

## 基类 {#bases}

`Error`。

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError/constructor) {#member-constructor-0}

```typescript
constructor(toolName: string, errors: string[], aiMessage?: AIMessage)
```

返回类型：`StructuredOutputParsingError`。

## 属性 {#properties}

### `aiMessage` {#member-aiMessage-0}

类型：`AIMessage<MessageStructure<MessageToolSet>>`。可选。

如果有对应的模型响应，此属性保存解析失败的那条响应。

相关类型：[`AIMessage`](https://reference.langchain.com/javascript/langchain/index/AIMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

### `cause` {#member-cause-1}

类型：`unknown`。可选。

继承自 `Error`。此类的构造函数不会设置此属性。

### `errors` {#member-errors-2}

类型：`string[]`。

模式校验返回的错误详情。

### `message` {#member-message-3}

类型：`string`。

继承自 `Error`。构造函数会为该错误生成说明消息。

### `name` {#member-name-4}

类型：`string`。

继承自 `Error`。此类未自定义错误名称。

### `stack` {#member-stack-5}

类型：`string`。可选。

### `toolName` {#member-toolName-6}

类型：`string`。

结构化输出工具的名称。

### `stackTraceLimit` {#member-stackTraceLimit-7}

类型：`number`。

## 方法 {#methods}

### [`captureStackTrace`](https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError/captureStackTrace) {#member-captureStackTrace-0}

### [`prepareStackTrace`](https://reference.langchain.com/javascript/langchain/browser/StructuredOutputParsingError/prepareStackTrace) {#member-prepareStackTrace-1}

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/errors.ts#L37)
