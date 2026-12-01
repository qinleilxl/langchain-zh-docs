---
title: tracers/log_stream
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tracers/log_stream
descriptionZh: "通过流式回调记录运行日志、JSON Patch 及事件。"
status: translated
qualifiedName: "@langchain/core/tracers/log_stream"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tracers/log_stream.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

日志流以 JSON Patch 表示运行状态的变化。接收端可以逐步应用补丁，重建完整日志。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/tracers/log_stream";
```

## 函数 {#functions}

### [`isLogStreamHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/isLogStreamHandler) {#member-isLogStreamHandler-0}

类型守卫，用于判断一个回调处理器是否为 `LogStreamCallbackHandler`。

## 类 {#classes}

### [`LogStreamCallbackHandler`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandler) {#member-LogStreamCallbackHandler-0}

继承 `BaseTracer` 的回调处理器。它记录运行的执行过程，并向日志流发出 `RunLog`。

### [`RunLog`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLog) {#member-RunLog-1}

一组 JSON Patch 操作，描述如何从空对象构建运行状态。这种精简格式可以序列化成 JSON 并通过网络传输。接收方可使用任意兼容 [JSON Patch](https://jsonpatch.com) 的库重建状态。

### [`RunLogPatch`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunLogPatch) {#member-RunLogPatch-2}

一组 JSON Patch 操作，描述如何从空对象构建运行状态。这种精简格式可以序列化成 JSON 并通过网络传输。接收方可使用任意兼容 [JSON Patch](https://jsonpatch.com) 的库重建状态。

## 接口 {#interfaces}

### [`LogStreamCallbackHandlerInput`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogStreamCallbackHandlerInput) {#member-LogStreamCallbackHandlerInput-0}

在 `BaseCallbackHandlerInput` 的基础上配置日志流处理器。基类的回调选项可指定忽略哪些事件。

## 类型别名 {#type-aliases}

### [`LogEntry`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/LogEntry) {#member-LogEntry-0}

表示 `LogStreamCallbackHandler` 中一项日志记录的数据结构。

### [`RunState`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/RunState) {#member-RunState-1}

表示运行日志累积到当前为止的状态，包括输出和子运行日志。

### [`SchemaFormat`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/SchemaFormat) {#member-SchemaFormat-2}

日志架构格式，可取 `"original"` 或 `"streaming_events"`。

### [`StreamEvent`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/StreamEvent) {#member-StreamEvent-3}

`streamEvents()` 产生的流式事件的数据结构。

### [`StreamEventData`](https://reference.langchain.com/javascript/langchain-core/tracers/log_stream/StreamEventData) {#member-StreamEventData-4}

与 `StreamEvent` 一起传递的事件数据。
