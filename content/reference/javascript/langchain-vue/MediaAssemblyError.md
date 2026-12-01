---
title: MediaAssemblyError
kind: class
source: https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError
descriptionZh: 媒体句柄在消息完成前发生故障时使用的结构化错误。
status: translated
qualifiedName: @langchain/vue/MediaAssemblyError
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L43
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# MediaAssemblyError

> `@langchain/vue` 类

媒体句柄在所属消息完成前发生故障时，会使用这个带类型的错误：`media.stream` 会抛出它，`media.blob` 和 `media.objectURL` 会以它作为拒绝原因。`partialBytes` 保留发生故障前已累积的字节，供调用方尝试恢复数据或排查问题。

## 签名 {#signature}

```javascript
class MediaAssemblyError
```

## 继承 {#extends}

- `Error`

## 构造函数 {#constructors}

## 属性 {#properties}

## 方法 {#methods}

### `constructor` {#member-constructor-0}

`constructor →  MediaAssemblyError`

[查看 `constructor()` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError/constructor)。

### `cause` {#member-cause-0}

`cause: unknown`

### `kind` {#member-kind-1}

`kind: MediaAssemblyErrorKind`

### `message` {#member-message-2}

`message: string`

### `messageId` {#member-messageId-3}

`messageId: string`

### `name` {#member-name-4}

`name: string`

### `partialBytes` {#member-partialBytes-5}

`partialBytes: Uint8Array`

### `stack` {#member-stack-6}

`stack: string`

### `stackTraceLimit` {#member-stackTraceLimit-7}

`stackTraceLimit: number`

### `captureStackTrace` {#member-captureStackTrace-0}

此方法由运行环境中的 `Error` 继承，官方 Vue 参考未提供独立说明页。

### `prepareStackTrace` {#member-prepareStackTrace-1}

此方法由运行环境中的 `Error` 继承，官方 Vue 参考未提供独立说明页。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L43)。
