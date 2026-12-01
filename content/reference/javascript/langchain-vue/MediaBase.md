---
title: MediaBase
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/MediaBase
descriptionZh: 媒体组装器返回的各类媒体句柄的共享接口。
status: translated
qualifiedName: @langchain/vue/MediaBase
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L78
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# MediaBase

> `@langchain/vue` 接口

`MediaAssembler` 返回的不同媒体句柄都使用这组公共接口。所属消息仍在处理时，句柄会实时更新：

- `partialBytes` 是截至当前收到的全部字节的快照。
- `stream` 是一个按需初始化的单消费者字节流，具体用法见该属性。
- `blob` 和 `objectURL` 在收到 `message-finish` 时完成。
- 如果句柄以 `MediaAssemblyErrorKind` 中的一种故障结束，就会设置 `error`。

## 签名 {#signature}

```javascript
interface MediaBase
```

## 属性 {#properties}

### `blob` {#member-blob-0}

`readonly blob: Promise<Blob>`

收到 `message-finish` 时兑现为拼接后的 `Blob`。

[查看 `blob` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/blob)。

### `error` {#member-error-1}

`readonly error?: MediaAssemblyError`

仅当句柄以错误结束时设置。

[查看 `error` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/error)。

### `id` {#member-id-2}

`readonly id?: string`

提供方在原始内容块中附带的 ID；若没有提供则省略。

[查看 `id` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/id)。

### `messageId` {#member-messageId-3}

`readonly messageId: string`

所属消息的 ID。

[查看 `messageId` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/messageId)。

### `mimeType` {#member-mimeType-4}

`readonly mimeType?: string`

媒体的 MIME 类型，可省略。

[查看 `mimeType` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/mimeType)。

### `monotonic` {#member-monotonic-5}

`readonly monotonic: boolean`

用于诊断。若内容块序号乱序到达，则为 `false`。

[查看 `monotonic` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/monotonic)。

### `namespace` {#member-namespace-6}

`readonly namespace: string[]`

该媒体所属的协议命名空间。

[查看 `namespace` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/namespace)。

### `node` {#member-node-7}

`readonly node?: string`

产生媒体的节点；如果没有给出则省略。

[查看 `node` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/node)。

### `objectURL` {#member-objectURL-8}

`readonly objectURL: Promise<string>`

首次访问时才通过 `URL.createObjectURL` 从 `blob` 创建 URL，之后会返回同一个已缓存的 URL。调用 `revoke()` 释放后，再次访问会生成新的 URL。为防止泄漏，`ThreadStream.close()` 也会自动释放它。

[查看 `objectURL` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/objectURL)。

### `partialBytes` {#member-partialBytes-9}

`readonly partialBytes: Uint8Array`

已累积字节的实时视图；消息完成后为最终字节。

[查看 `partialBytes` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/partialBytes)。

### `stream` {#member-stream-10}

`readonly stream: ReadableStream<Uint8Array>`

实时字节流。采用惰性初始化，首次访问时才创建。先投入此前已经累积的 `partialBytes`，然后继续接收后续数据块。对来自 URL 的内容块，首次读取时才触发 `fetch()` 并传入响应体。重复访问会得到同一个 `ReadableStream`。可以读取、释放锁，再在需要时重新取得读取器，例如 React StrictMode 重新执行副作用时。`ReadableStream.locked` 的标准约定不允许同时有多个读取器；确实需要多路同时消费时，使用 `stream.tee()`。

[查看 `stream` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/stream)。

### `url` {#member-url-11}

`readonly url?: string`

只有原始内容块提供的是 `url` 而不是 `data` 时才存在。此时 `blob`、`stream` 与 `objectURL` 会在首次访问时通过此地址发起惰性请求。

[查看 `url` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/url)。

## 方法 {#methods}

### `revoke` {#member-revoke-0}

`revoke(): void`

释放当前缓存的对象 URL（如果存在）。下次访问 `objectURL` 时会从同一个 Blob 创建新 URL。重复调用结果不变。

[查看 `revoke` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/MediaBase/revoke)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L78)。
