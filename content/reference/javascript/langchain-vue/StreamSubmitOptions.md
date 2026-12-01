---
title: StreamSubmitOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions
descriptionZh: 单次提交的可选参数，包括运行配置、分叉检查点与并发策略。
status: translated
qualifiedName: @langchain/vue/StreamSubmitOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L451
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# StreamSubmitOptions

> `@langchain/vue` 接口

单次提交的可选参数，包括运行配置、分叉检查点与并发策略。

## 签名 {#signature}

```typescript
interface StreamSubmitOptions
```

可为 `StateType` 与 `ConfigurableType` 提供类型参数；两者默认均为 `Record<string, unknown>`。

## 属性 {#properties}

### `_stateType` {#member-_stateType-0}

`_stateType?: StateType`

用于携带状态类型信息的内部类型字段。

### `config` {#member-config-1}

`config?: { configurable?: ConfigurableType; recursion_limit?: number; tags?: string[]; [key: string]: unknown }`

传给运行的配置，包括可配置值、递归限制、标签和额外键。

### `forkFrom` {#member-forkFrom-2}

`forkFrom?: string`

从明确指定的检查点分叉，而不是从线程的最新状态开始。在派发前，SDK 将此便捷别名写入 `config.configurable.checkpoint_id`。服务端通过与旧协议兼容的这一字段接收分叉目标，不会收到顶层的 `forkFrom`。

### `metadata` {#member-metadata-3}

`metadata?: Record<string, unknown>`

与此次运行一起提交的元数据。

### `multitaskStrategy` {#member-multitaskStrategy-4}

`multitaskStrategy?: "rollback" | "interrupt" | "enqueue" | "reject"`

控制线程已在运行时如何处理新提交。

- `"interrupt"`（本版本对客户端已观察到的活动运行默认使用）：在服务器端取消当前运行，保留已完成的步骤，再启动新运行。
- `"rollback"`：同样取消当前运行，但服务端也会删除此次运行及其检查点。
- `"enqueue"`：不取消当前运行；将新提交放入 `StreamController.queueStore`，待当前活动运行终止后派发。
- `"reject"`：已有运行正在执行时在客户端抛出错误。

若客户端未观察到活动运行，只向服务器传递显式提供的策略。不指定时，服务器可将提交排在客户端尚未观测到的运行之后。

### `onError` {#member-onError-5}

`onError?: (error: unknown) => void`

单次提交的错误回调。无论是在首个事件之前（例如网络或派发失败），还是在流式传输过程中出错，都会调用。错误仍会写入 `RootSnapshot.error`；该局部回调可用于显示提示或把错误写入组件状态，界面其他部分可继续通过 `stream.error` 处理展示。

### `signal` {#member-signal-6}

`signal?: AbortSignal`

用于中止这次提交的信号。

### `threadId` {#member-threadId-7}

`threadId?: string | null`

仅本次提交覆盖线程 ID。控制器会在派发前重新绑定。后续提交继续使用新 ID，直到组合式函数的 `threadId` 参数变化。可用于不卸载组件就发起新线程，例如“新对话”按钮。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L451)。
