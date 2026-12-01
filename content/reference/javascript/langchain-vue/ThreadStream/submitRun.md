---
title: submitRun
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/ThreadStream/submitRun
descriptionZh: 启动运行，不启用 v1 的预先订阅兼容层。
status: translated
qualifiedName: @langchain/vue/ThreadStream.submitRun
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1362-L1380
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# submitRun

> `ThreadStream` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

启动运行，但跳过 v1 为延迟读取的投影提前订阅的兼容逻辑。

v1 的 `run.start` 会立即打开通配的 `values` 投影，让 `thread.output` 和 `thread.values` 不论访问顺序如何都能取得结果。它还会调用 `#ensureLifecycleTracking`，再打开一个通配的 `["lifecycle", "input"]` 订阅。这两项订阅会把 `#computeUnionFilter` 计算出的联合筛选范围扩大到所有命名空间，使按需扩大范围并切换流的机制失效。

`submitRun` 跳过这层兼容逻辑，因此自行管理内容订阅的调用方（例如 `StreamController`）可以保留原本要求的较窄筛选范围。生命周期和中断改由专用的 `#startLifecycleWatcher` 跟踪。无论使用 SSE 还是 WebSocket，监听器都会在范围较窄的内容订阅之外打开通配的 `["lifecycle", "input"]` 事件流。

若提供 `forkFrom`，SDK 会将它写入 `config.configurable.checkpoint_id`，从指定检查点创建分支，而不是使用线程的最新检查点。

## 签名 {#signature}

```typescript
async submitRun(params: {
  input?: unknown;
  config?: unknown;
  metadata?: Record<string, unknown>;
  forkFrom?: string;
  multitaskStrategy?: "reject" | "rollback" | "interrupt" | "enqueue";
}): Promise<RunResult>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `params` | 见上方签名 | 是 | 可指定输入、配置、元数据、用于分支的检查点和多任务策略。 |

## 返回值 {#returns}

返回 `Promise<RunResult>`，提供协议返回的运行结果。

返回 [ThreadStream 的成员列表](https://reference.langchain.com/javascript/langchain-vue/ThreadStream#member-submitRun-5)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/index.ts#L1362-L1380)。
