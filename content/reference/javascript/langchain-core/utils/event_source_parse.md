---
title: utils/event_source_parse
kind: module
source: https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse
descriptionZh: "将服务器发送事件（SSE）的字节流解析为消息。"
status: translated
qualifiedName: "@langchain/core/utils/event_source_parse"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/utils/event_source_parse.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

本模块提供服务器发送事件（SSE）的解析工具，分别处理字节、行和消息。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/utils/event_source_parse";
```

## 函数 {#functions}

### [`convertEventStreamToIterableReadableDataStream`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/convertEventStreamToIterableReadableDataStream) {#member-convertEventStreamToIterableReadableDataStream-0}

将事件可读流转换成可异步迭代的数据流。

### [`getBytes`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getBytes) {#member-getBytes-1}

读取 `ReadableStream`，并通过回调逐块交付字节。

### [`getLines`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getLines) {#member-getLines-2}

将任意大小的字节块切分成 EventSource 行缓冲区。每行采用 `field: value` 格式，以 `\r`、`\n` 或 `\r\n` 结尾。

### [`getMessages`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/getMessages) {#member-getMessages-3}

将行缓冲区解析成 `EventSourceMessage`。

## 接口 {#interfaces}

### [`EventSourceMessage`](https://reference.langchain.com/javascript/langchain-core/utils/event_source_parse/EventSourceMessage) {#member-EventSourceMessage-0}

表示事件流中的一条消息。字段含义参见 [MDN 的 SSE 事件流格式](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events#Event_stream_format)。

## 变量 {#variables}

### `EventStreamContentType` {#member-EventStreamContentType-0}

`EventStreamContentType: "text/event-stream"`

SSE 的媒体类型。
