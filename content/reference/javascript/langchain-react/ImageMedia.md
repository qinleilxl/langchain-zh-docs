---
title: "ImageMedia"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/ImageMedia"
descriptionZh: "流式组装的图片句柄，可包含提供方声明的像素宽高。"
status: "translated"
qualifiedName: "@langchain/react/ImageMedia"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L148"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# ImageMedia

> `@langchain/react`

图片句柄继承 [`MediaBase`](https://reference.langchain.com/javascript/langchain-react/MediaBase)。还提供固定类型 `"image"`；原始内容块携带尺寸时，也提供像素宽高。

这是 `MediaAssembler` 组装媒体时提供的共享接口。所属消息仍在传输时，句柄会持续更新：

- `partialBytes` 提供截至当前已接收字节的快照。
- `stream` 是按需创建、同一时间仅供一个读取器使用的字节流。具体行为见下方访问说明。
- `blob` 和 `objectURL` 在 `message-finish` 时完成。
- 句柄因 [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyErrorKind) 中的一种原因失败时，`error` 会被设置。

## 签名 {#signature}

```javascript
interface ImageMedia
```

## 继承自 {#extends}

- [`MediaBase`](https://reference.langchain.com/javascript/langchain-react/MediaBase)

## 属性 {#properties}

<span id="inherited-MediaBase-blob-0"></span>
### `blob` {#member-blob-0}

类型：`Promise<Blob>`。

收到 `message-finish` 时，Promise 兑现为所有字节合并后的 `Blob`。

<span id="inherited-MediaBase-error-1"></span>
### `error` {#member-error-1}

类型：`MediaAssemblyError | undefined`。

仅在句柄最终以错误状态结束时设置。

### `height` {#member-height-2}

类型：`number | undefined`。

原始内容块的像素高度，仅在提供方发送时存在。

<span id="inherited-MediaBase-id-2"></span>
### `id` {#member-id-3}

类型：`string | undefined`。

发出原始内容块的提供方给出的 ID；如果提供方未发送，则省略。

<span id="inherited-MediaBase-messageId-3"></span>
### `messageId` {#member-messageId-4}

类型：`string`。

所属消息的 ID。

<span id="inherited-MediaBase-mimeType-4"></span>
### `mimeType` {#member-mimeType-5}

类型：`string | undefined`。

提供方声明的 MIME 类型，未声明时省略。

<span id="inherited-MediaBase-monotonic-5"></span>
### `monotonic` {#member-monotonic-6}

类型：`boolean`。

诊断字段；内容块索引乱序抵达时为 `false`。

<span id="inherited-MediaBase-namespace-6"></span>
### `namespace` {#member-namespace-7}

类型：`string[]`。

该消息的协议命名空间。

<span id="inherited-MediaBase-node-7"></span>
### `node` {#member-node-8}

类型：`string | undefined`。

产生内容的图节点名称，若可用。

<span id="inherited-MediaBase-objectURL-8"></span>
### `objectURL` {#member-objectURL-9}

类型：`Promise<string>`。

首次访问时通过 `URL.createObjectURL` 为 `blob` 创建并缓存对象 URL。重复访问返回同一个 URL。调用 `revoke()` 释放它，下一次访问会重新创建。关闭 `ThreadStream` 时也会自动撤销，以防资源泄露。

<span id="inherited-MediaBase-partialBytes-9"></span>
### `partialBytes` {#member-partialBytes-10}

类型：`Uint8Array`。

已累积字节的实时视图。消息完成后保留最终字节。

<span id="inherited-MediaBase-stream-10"></span>
### `stream` {#member-stream-11}

类型：`ReadableStream<Uint8Array<ArrayBufferLike>>`。

实时字节流，仅在首次访问时创建。它先提供已经累积的 `partialBytes`，再接收后续数据块。对以 URL 为数据源的块，首次访问会触发 `fetch()` 并转发响应正文。重复访问返回同一个 `ReadableStream` 引用，可以读取、释放锁后再获取读取器，例如 React StrictMode 重新运行 effect 时。`ReadableStream.locked` 阻止并行读取；确实需要多个实时使用者时，可用 `stream.tee()`。

### `type` {#member-type-12}

类型：`"image"`。

句柄对应的媒体类型，用于区分联合类型。

<span id="inherited-MediaBase-url-11"></span>
### `url` {#member-url-13}

类型：`string | undefined`。

仅在原始内容块带有 `url` 而不是 `data` 时存在。设置后，首次读取 `blob`、`stream` 或 `objectURL` 时才从该 URL 获取数据。

### `width` {#member-width-14}

类型：`number | undefined`。

原始内容块的像素宽度，仅在提供方发送时存在。

## 方法 {#methods}

<span id="inherited-MediaBase-revoke-0"></span>
### [`revoke()`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/revoke) {#member-revoke-0}

签名：`revoke(): void`。

若当前缓存了对象 URL，则撤销它。此后读取 `objectURL` 会从 `Blob` 生成新 URL。可重复调用。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L148)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
