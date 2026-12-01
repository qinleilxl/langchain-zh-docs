---
title: "MediaAssemblyError"
kind: "class"
source: "https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError"
descriptionZh: "消息完成前组装失败时报告的错误，包含失败前累积的字节。"
status: "translated"
qualifiedName: "@langchain/react/MediaAssemblyError"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L43"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# MediaAssemblyError

> `@langchain/react`

媒体句柄在消息完成前失败时，`media.stream` 会抛出此类型的错误，`media.blob` 和 `media.objectURL` 的 Promise 会以此错误拒绝。需要恢复数据或诊断问题时，可通过 `partialBytes` 读取失败前累积的字节。

## 签名 {#signature}

```javascript
class MediaAssemblyError
```

## 继承自 {#extends}

- `Error`

## 构造函数 {#constructors}

### [`constructor()`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/constructor) {#member-constructor-0}

类型：`MediaAssemblyError`。

使用错误类别、所属消息 ID 和已累积字节创建错误。还可指定消息文本以及含有 `cause` 的选项对象。

## 属性 {#properties}

### `cause` {#member-cause-0}

类型：`unknown | undefined`。

传给构造函数选项的原始错误原因，可省略。

### `kind` {#member-kind-1}

类型：`MediaAssemblyErrorKind`。

媒体组装失败的类别。

### `message` {#member-message-2}

类型：`string`。

错误消息，未传入时根据错误类别和消息 ID 生成。

### `messageId` {#member-messageId-3}

类型：`string`。

出错的媒体所属消息的 ID。

### `name` {#member-name-4}

类型：`string`。

错误名称，固定为 `"MediaAssemblyError"`。

### `partialBytes` {#member-partialBytes-5}

类型：`Uint8Array`。

失败前已经累积的字节。

### `stack` {#member-stack-6}

类型：`string | undefined`。

从 `Error` 继承的调用栈信息。

### `stackTraceLimit` {#member-stackTraceLimit-7}

类型：`number`。

从 `Error` 继承的栈帧数上限。

## 方法 {#methods}

### `captureStackTrace()` {#member-captureStackTrace-0}

运行环境支持时，从 `Error` 继承的调用栈捕获方法。

### `prepareStackTrace()` {#member-prepareStackTrace-1}

运行环境支持时，从 `Error` 继承的自定义调用栈格式化方法。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L43)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
