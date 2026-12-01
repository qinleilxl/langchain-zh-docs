---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError/constructor
descriptionZh: 创建记录失败类型和已接收字节的媒体组装错误。
status: translated
qualifiedName: @langchain/vue/MediaAssemblyError.constructor
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L50-L63
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# constructor

> `MediaAssemblyError` 的构造函数，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

创建 [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError)，记录媒体组装失败的类型、消息 ID，以及失败前已接收的字节。若未指定错误消息，构造函数会根据错误类型和消息 ID 生成默认消息。

## 签名 {#signature}

```typescript
constructor(
  kind: MediaAssemblyErrorKind,
  messageId: string,
  partialBytes: Uint8Array,
  message?: string,
  options?: { cause?: unknown }
): MediaAssemblyError
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `kind` | [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyErrorKind) | 是 | 媒体组装失败的类型。 |
| `messageId` | `string` | 是 | 出错的媒体消息 ID。 |
| `partialBytes` | `Uint8Array` | 是 | 失败前已接收的字节。 |
| `message` | `string` | 否 | 可选的自定义错误消息。 |
| `options` | `{ cause?: unknown }` | 否 | 可通过 `cause` 保留导致失败的原始错误。 |

## 返回值 {#returns}

[`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError) 实例。

返回 [MediaAssemblyError 的成员列表](https://reference.langchain.com/javascript/langchain-vue/MediaAssemblyError#member-constructor-0)。

## 相关类型 {#related-types}

[`Uint8Array`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L50-L63)。
