---
title: ThreadStream
kind: class
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream
descriptionZh: 特定线程的协议连接包装，用于发起运行、订阅事件与响应中断。
status: translated
qualifiedName: @langchain/vue/ThreadStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L528
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# ThreadStream

> `@langchain/vue` 类的类型

特定线程的协议连接的高层封装。

在线程中心协议中，线程由检查点持久保存，而连接是临时的。`ThreadStream` 是用来与线程交互的客户端句柄：支持启动运行、订阅事件、读取已组装的投影（如 `messages`、`values`、`toolCalls`）和响应中断。

通过 `client.threads.stream(threadId?, { assistantId? })` 创建实例。泛型参数 `TExtensions` 可以描述助手的 `custom:<name>` 转换器投影，将 `thread.extensions.<name>` 收窄为 `ThreadExtension<payload>`；默认是 `Record<string, unknown>`。Vue 包导出其类型，固定版本的 LangGraph SDK 将它实现为类。

## 签名 {#signature}

```typescript
export class ThreadStream<
  TExtensions extends Record<string, unknown> = Record<string, unknown>,
>
```

## 属性 {#properties}

### `agent` {#member-agent-0}

`readonly agent: ThreadModules["agent"]`

智能体相关的协议模块。

### `assistantId` {#member-assistantId-1}

`readonly assistantId: string`

此流绑定的助手 ID。

### `input` {#member-input-2}

`readonly input: ThreadModules["input"]`

响应或注入输入的协议模块。

[查看 `input` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/input)。

### `interrupted` {#member-interrupted-3}

`interrupted: boolean`

是否已收到生命周期 `"interrupted"` 事件，即运行是否中断。与进程内的 `run.interrupted` 对应。

### `interrupts` {#member-interrupts-4}

`readonly interrupts: InterruptPayload[]`

运行期间收到的中断载荷，如有。与进程内的 `run.interrupts` 对应。

### `ordering` {#member-ordering-5}

`readonly ordering: SessionOrderingState`

会话的协议排序状态。

### `run` {#member-run-6}

`readonly run: ThreadModules["run"]`

启动和控制线程运行的协议模块。

[查看 `run` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/run)。

### `state` {#member-state-7}

`readonly state: ThreadModules["state"]`

读取线程状态和检查点等数据的协议模块。

### `threadId` {#member-threadId-8}

`readonly threadId: string`

此流关联的线程 ID。

### `audio` {#member-audio-9}

`AsyncIterable<AudioMedia>`

已组装的音频媒体投影。

### `extensions` {#member-extensions-10}

`ThreadExtensions<TExtensions>`

按名称读取智能体的自定义扩展投影。

### `files` {#member-files-11}

`AsyncIterable<FileMedia>`

已组装的文件媒体投影。

### `images` {#member-images-12}

`AsyncIterable<ImageMedia>`

已组装的图像媒体投影。

### `messages` {#member-messages-13}

`AsyncIterable<StreamingMessageHandle>`

可异步迭代的流式消息句柄。

### `output` {#member-output-14}

`Promise<unknown>`

线程运行的输出。

### `subagents` {#member-subagents-15}

`AsyncIterable<SubagentHandle>`

可异步迭代的子智能体句柄。

### `subgraphs` {#member-subgraphs-16}

`AsyncIterable<SubgraphHandle>`

可异步迭代的子图句柄。

### `toolCalls` {#member-toolCalls-17}

`AsyncIterable<ClientAssembledToolCall>`

客户端 SDK 组装的工具调用句柄流。

### `values` {#member-values-18}

`AsyncIterable<unknown> & PromiseLike<unknown>`

既可异步迭代，又可等待结果的状态值投影。

### `video` {#member-video-19}

`AsyncIterable<VideoMedia>`

已组装的视频媒体投影。

## 方法 {#methods}

### `close` {#member-close-0}

关闭流并释放底层资源。

[查看 `close` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/close)。

### `onError` {#member-onError-1}

注册流级故障的监听器，例如服务器主动发来错误帧，或者传输放弃重新连接。返回取消订阅函数。

[查看 `onError` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/onError)。

### `onEvent` {#member-onEvent-2}

监听线程中每个全局唯一的事件。在用户订阅的内容流与生命周期监听器之间，同一个 `event_id` 只触发一次。没有 `event_id` 的事件始终传递，无标识时不会去重。返回取消订阅函数。`StreamController` 使用它驱动发现逻辑，并接收较窄的内容流无法覆盖的深层中断。

[查看 `onEvent` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/onEvent)。

### `respondInput` {#member-respondInput-3}

不经 v1 的预先启动逻辑响应中断。它与 `input.respond` 并存的原因，可参阅 `submitRun`。

[查看 `respondInput` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/respondInput)。

### `startLifecycleWatcher` {#member-startLifecycleWatcher-4}

启动监听所有命名空间的生命周期监听器。此公开方法是幂等的。通常由 `submitRun` 或 `respondInput` 按需启动，以免新建线程尚未在服务器创建时，SSE 请求得到 404。如果调用方已经知道服务器上有此线程，例如正在恢复现有线程的 `StreamController.hydrate`，可提前启动。`depth: 1` 的根内容流无法覆盖任意深度的子智能体生命周期，这个监听器可覆盖全部命名空间，因而也能从已保存的线程中发现子智能体。重复调用会复用正在启动的 Promise。

[查看 `startLifecycleWatcher` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/startLifecycleWatcher)。

### `submitRun` {#member-submitRun-5}

不经 v1 的预先启动逻辑直接开启运行。旧入口 `run.start` 会提前开启通配 `values` 投影，使 `thread.output` 和 `thread.values` 不受读取顺序影响，还会通过 `#ensureLifecycleTracking` 开启另一条通配的 `["lifecycle", "input"]` 订阅。这两条订阅会让 `#computeUnionFilter` 扩展为通配，从而绕过按需扩展的流切换。

`submitRun` 跳过这两步。像 `StreamController` 这样自行管理内容订阅的调用方，可保留所需的窄筛选。专用的 `#startLifecycleWatcher` 单独处理生命周期和中断；在 SSE 和 WebSocket 上，它都会与窄内容流并行开启通配 `["lifecycle", "input"]` 流。

[查看 `submitRun` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/submitRun)。

### `subscribe` {#member-subscribe-6}

订阅协议层原始通道并读取事件。若需要已经组装的投影，请改用惰性 getter：`thread.messages`、`thread.values`、`thread.toolCalls`、`thread.subgraphs`、`thread.subagents` 和 `thread.output`。

[查看 `subscribe` 的完整参考](https://reference.langchain.com/javascript/langchain-vue/ThreadStream/subscribe)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L528)。
