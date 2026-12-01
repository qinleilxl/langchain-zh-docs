---
title: AudioMedia
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/AudioMedia
descriptionZh: 音频流的媒体句柄，支持读取字节、Blob 和文字转录。
status: translated
qualifiedName: @langchain/vue/AudioMedia
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L138
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# AudioMedia

> `@langchain/vue` 接口

`MediaAssembler` 返回的不同媒体句柄都使用这组公共接口。所属消息仍在处理时，句柄会实时更新：

- `partialBytes` 是截至当前收到的全部字节的快照。
- `stream` 是一个按需初始化的单消费者字节流，具体用法见该属性。
- `blob` 和 `objectURL` 在收到 `message-finish` 时完成。
- 如果句柄以 `MediaAssemblyErrorKind` 中的一种故障结束，就会设置 `error`。

## 签名 {#signature}

```javascript
interface AudioMedia
```

## 继承 {#extends}

- [`MediaBase`](https://reference.langchain.com/javascript/langchain-vue/MediaBase)

## 属性 {#properties}

### `blob` {#member-blob-0}

`readonly blob: Promise<Blob>`

收到 `message-finish` 时兑现为拼接后的 `Blob`。

### `error` {#member-error-1}

`readonly error?: MediaAssemblyError`

仅当句柄以错误结束时设置。

### `id` {#member-id-2}

`readonly id?: string`

提供方在原始内容块中附带的 ID；若没有提供则省略。

### `messageId` {#member-messageId-3}

`readonly messageId: string`

所属消息的 ID。

### `mimeType` {#member-mimeType-4}

`readonly mimeType?: string`

媒体的 MIME 类型，可省略。

### `monotonic` {#member-monotonic-5}

`readonly monotonic: boolean`

用于诊断。若内容块序号乱序到达，则为 `false`。

### `namespace` {#member-namespace-6}

`readonly namespace: string[]`

该媒体所属的协议命名空间。

### `node` {#member-node-7}

`readonly node?: string`

产生媒体的节点；如果没有给出则省略。

### `objectURL` {#member-objectURL-8}

`readonly objectURL: Promise<string>`

首次访问时才通过 `URL.createObjectURL` 从 `blob` 创建 URL，之后会返回同一个已缓存的 URL。调用 `revoke()` 释放后，再次访问会生成新的 URL。为防止泄漏，`ThreadStream.close()` 也会自动释放它。

### `partialBytes` {#member-partialBytes-9}

`readonly partialBytes: Uint8Array`

已累积字节的实时视图；消息完成后为最终字节。

### `stream` {#member-stream-10}

`readonly stream: ReadableStream<Uint8Array>`

实时字节流。采用惰性初始化，首次访问时才创建。先投入此前已经累积的 `partialBytes`，然后继续接收后续数据块。对来自 URL 的内容块，首次读取时才触发 `fetch()` 并传入响应体。重复访问会得到同一个 `ReadableStream`。可以读取、释放锁，再在需要时重新取得读取器，例如 React StrictMode 重新执行副作用时。`ReadableStream.locked` 的标准约定不允许同时有多个读取器；确实需要多路同时消费时，使用 `stream.tee()`。

### `transcript` {#member-transcript-11}

`readonly transcript: Promise<string | undefined>`

汇总同一消息中各音频内容块的文字转录。收到 `message-finish` 时兑现为拼接后的文本；若没有任何内容块携带转录，则为 `undefined`。

### `type` {#member-type-12}

`readonly type: "audio"`

媒体内容块的类型标记。

### `url` {#member-url-13}

`readonly url?: string`

只有原始内容块提供的是 `url` 而不是 `data` 时才存在。此时 `blob`、`stream` 与 `objectURL` 会在首次访问时通过此地址发起惰性请求。

## 方法 {#methods}

### `revoke` {#member-revoke-0}

`revoke(): void`

释放当前缓存的对象 URL（如果存在）。下次访问 `objectURL` 时会从同一个 Blob 创建新 URL。重复调用结果不变。

[查看 `revoke` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/AudioMedia/revoke)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L138)。
