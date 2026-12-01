---
title: ToolInputParsingException
kind: class
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException
descriptionZh: "工具输入无法解析或不符合输入模式时抛出的异常。"
status: translated
qualifiedName: "@langchain/core/tools/ToolInputParsingException"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/utils.ts#L30
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export class ToolInputParsingException extends Error
```

处理工具输入解析失败的自定义异常。此类继承 JavaScript 内置的 `Error`，并增加可选的 `output` 属性，用于保存导致错误的输出。

可以通过 `message` 查看出错原因，通过可选的 `output` 查看触发错误的原始内容。

## 相关指南 {#related-docs}

- [结构化输出](https://docs.langchain.com/oss/javascript/langchain/structured-output)

## 基类 {#bases}

- [`Error`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error)

## 构造函数 {#constructors}

### [`constructor`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException/constructor) {#member-constructor-0}

返回类型：`ToolInputParsingException`。

创建并初始化此类实例。

## 属性 {#properties}

### `cause` {#member-cause-0}

类型：`unknown`。

底层错误（如果有）。

包装底层错误时可以设置此字段，方便异常处理程序查看原始错误。固定版本的 `ToolInputParsingException` 构造函数不会直接设置 `cause`。

### `message` {#member-message-1}

类型：`string`。

供人阅读的错误消息。

### `name` {#member-name-2}

类型：`string`。

调用工具时使用的名称。

### [`output`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInputParsingException/output) {#member-output-3}

类型：`string`。

构造函数可选传入的原始输出，有助于定位解析错误。

### `stack` {#member-stack-4}

类型：`string`。

JavaScript 错误的堆栈信息（如果有）。

### `stackTraceLimit` {#member-stackTraceLimit-5}

类型：`number`。

记录的最大堆栈帧数。

## 方法 {#methods}

### `captureStackTrace` {#member-captureStackTrace-0}

在目标对象上记录当前堆栈，可指定不显示的构造函数。

### `prepareStackTrace` {#member-prepareStackTrace-1}

用于定制堆栈字符串的格式化函数。

