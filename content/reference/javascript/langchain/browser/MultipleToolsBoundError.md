---
title: MultipleToolsBoundError
kind: class
source: https://reference.langchain.com/javascript/langchain/browser/MultipleToolsBoundError
descriptionZh: "表示传给 createAgent 的语言模型已绑定工具。"
status: translated
qualifiedName: "langchain/browser/MultipleToolsBoundError"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/errors.ts#L7
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

表示传给 createAgent 的语言模型已绑定工具。

## 签名 {#signature}

```typescript
export class MultipleToolsBoundError extends Error
```

此错误表示传给 `createAgent` 的语言模型已绑定工具。请传入尚未绑定工具的模型，由智能体绑定 `tools` 参数中提供的工具。

**说明：** 英文参考页误用了其他类型的说明来描述继承的 `cause`、`message` 和 `name` 属性。此处以源码为准。

## 基类 {#bases}

`Error`。

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain/browser/MultipleToolsBoundError/constructor) {#member-constructor-0}

```typescript
constructor()
```

返回类型：`MultipleToolsBoundError`。

## 属性 {#properties}

### `cause` {#member-cause-0}

类型：`unknown`。可选。

继承自 `Error`。此类的构造函数不会设置此属性。

### `message` {#member-message-1}

类型：`string`。

继承自 `Error`。构造函数会为该错误生成说明消息。

### `name` {#member-name-2}

类型：`string`。

继承自 `Error`。此类未自定义错误名称。

### `stack` {#member-stack-3}

类型：`string`。可选。

### `stackTraceLimit` {#member-stackTraceLimit-4}

类型：`number`。

## 方法 {#methods}

### [`captureStackTrace`](https://reference.langchain.com/javascript/langchain/browser/MultipleToolsBoundError/captureStackTrace) {#member-captureStackTrace-0}

### [`prepareStackTrace`](https://reference.langchain.com/javascript/langchain/browser/MultipleToolsBoundError/prepareStackTrace) {#member-prepareStackTrace-1}

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/errors.ts#L7)
