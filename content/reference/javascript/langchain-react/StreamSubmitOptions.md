---
title: StreamSubmitOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions
descriptionZh: 设置提交时的运行配置、线程和并发处理策略。
status: translated
qualifiedName: @langchain/react/StreamSubmitOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L451
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# StreamSubmitOptions

> `@langchain/react`

定义提交运行时可传入的选项，包括运行配置、线程覆盖以及运行重叠时的处理策略。

## 签名 {#signature}

```javascript
interface StreamSubmitOptions
```

## 属性 {#properties}

- <span id="member-_stateType-0"></span>`_stateType?: StateType`：类型定义中的可选字段。
- <span id="member-config-1"></span>`config`：运行配置。可包含 `configurable?: ConfigurableType`、`recursion_limit?: number`、`tags?: string[]` 及其他键。
- <span id="member-forkFrom-2"></span>`forkFrom?: string`：从指定检查点分叉，而不是从该线程的最新检查点开始。SDK 会在提交前将它写入 `config.configurable.checkpoint_id`，不会将顶层 `forkFrom` 发给服务端。
- <span id="member-metadata-3"></span>`metadata?: Record<string, unknown>`：运行的元数据。
- <span id="member-multitaskStrategy-4"></span>`multitaskStrategy?: "rollback" | "interrupt" | "enqueue" | "reject"`：线程已有运行时的策略。
  - `"interrupt"`（默认）：在服务端取消当前运行，保留已完成的步骤，再启动新的运行。
  - `"rollback"`：同样取消运行，但服务端也会删除该运行及其检查点。
  - `"enqueue"`：不取消当前运行；将提交加入队列，等当前运行终止后再转发。
  - `"reject"`：在客户端报错。

  如果客户端看不到正在进行的运行，它仅在显式指定策略时才会发送该选项。否则，服务端会将本次运行排到客户端未观察到的活动运行之后。
- <span id="member-onError-5"></span>`onError?: (error: unknown) => void`：该次提交的错误回调。首个事件到达前的网络或派发错误以及流中途的错误都会触发它；不会阻止错误写入根快照。可用于提示或将错误交给单个组件，同时让其他界面继续从 `stream.error` 渲染错误。
- <span id="member-signal-6"></span>`signal?: AbortSignal`：用于中止操作的信号。
- <span id="member-threadId-7"></span>`threadId?: string | null`：覆盖本次提交的线程 ID。控制器先重新绑定再提交运行。之后的提交会继续使用新 ID，直到 Hook 的 `threadId` 属性改变。适合实现无需卸载组件的“新对话”按钮。
