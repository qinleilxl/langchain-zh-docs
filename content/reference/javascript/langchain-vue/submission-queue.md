---
title: "提交队列"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/submission-queue"
descriptionZh: "在当前运行结束后按顺序派发客户端提交，响应式地查看和管理队列。"
status: "translated"
qualifiedName: "@langchain/vue/submission-queue"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 提交队列

> `@langchain/vue`

设置 `multitaskStrategy: "enqueue"` 后，即使有运行正在进行，用户仍可继续提交。队列完全由客户端管理。当前运行结束后，排队的请求会依次派发。使用配套的 [`useSubmissionQueue`](https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue) 可以查看队列。

> **进一步了解：** 如需了解排队输入的交互设计，请参阅[消息队列文档](https://docs.langchain.com/oss/javascript/langchain/frontend/message-queues)。

> **版本说明：** 本例使用默认的本地队列。固定版本也支持 [Agent Server 的 `queue: "server"` 选项](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L483-L489)，此时后端还需实现 Runs REST 接口；自定义适配器分支不使用该选项。

## 多任务策略 {#multitask-strategies}

调用 `submit()` 时传入 `multitaskStrategy`，可控制已有运行正在进行时如何处理新的提交：

| 策略 | 行为 |
| --- | --- |
| `"rollback"` | 默认策略。终止当前运行并立即派发新的提交。 |
| `"reject"` | 丢弃新提交，返回的 Promise 会被拒绝。 |
| `"enqueue"` | 将新提交放入客户端队列。当前运行结束后，逐个派发队列中的提交。 |
| `"interrupt"` | 服务器尚未支持此策略。目前客户端会回退到 `"rollback"` 的行为。 |

## 将运行加入队列 {#enqueueing-runs}

```tsx
import { HumanMessage } from "@langchain/core/messages";

void stream.submit({ messages: [new HumanMessage("follow-up")] }, { multitaskStrategy: "enqueue" });
```

返回值的用法不变：该 Promise 会在排队的运行最终完成时兑现。可以连续发起多次提交，它们会按调用顺序派发。

> **版本说明：** 上文保留了原指南对提交行为的描述。[固定版本的提交协调器](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/submit-coordinator.ts#L366-L406) 在已观察到活动运行且未指定策略时，默认使用 `"interrupt"`；显式 `"rollback"` 是另一种策略。如果 `"enqueue"` 走排队分支，提交 Promise 不等待排队运行结束，而是在[队列接受提交](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L60-L70)后返回。需要判断运行是否完成时，请观察相应的运行状态。

## `useSubmissionQueue` {#usesubmissionqueue}

可以在任意组件中以响应式方式订阅队列：

```vue
<script setup lang="ts">
import { useSubmissionQueue, type AnyStream } from "@langchain/vue";
import { HumanMessage } from "@langchain/core/messages";

const props = defineProps<{ stream: AnyStream }>();
const { entries, size, cancel, clear } = useSubmissionQueue(props.stream);

function enqueueTurn() {
  void props.stream.submit(
    { messages: [new HumanMessage("go")] },
    { multitaskStrategy: "enqueue" },
  );
}
</script>

<template>
  <button @click="enqueueTurn">Queue turn</button>

  <div v-if="size > 0">
    <p>{{ size }} queued</p>
    <ol>
      <li v-for="entry in entries" :key="entry.id">
        pending...
        <button @click="cancel(entry.id)">cancel</button>
      </li>
    </ol>
    <button @click="clear">Clear queue</button>
  </div>
</template>
```

### 返回结构 {#return-shape}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `entries` | `readonly SubmissionQueueEntry[]` | 所有待处理条目，按派发顺序排列。 |
| `size` | `number` | `entries.length` 的别名。 |
| `cancel(id)` | `(id: string) => Promise<boolean>` | 按 ID 移除一项；找到并移除时兑现为 `true`。 |
| `clear()` | `() => Promise<void>` | 清空队列。 |

每个 [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueEntry) 都携带 `{ id, input, options, enqueuedAt }`，因此可以在派发之前显示排队中的输入。

> **版本说明：** 上文保留了官方指南对队列字段的原有表述。以本页对应版本的 [`SubmissionQueueEntry` 声明](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/queue-adapter.ts#L14) 为准：排队输入的字段是 `values`，入队时间是 `createdAt`（`Date`）；`options` 和服务器运行 ID `runId` 都是可选字段。

> **Vue 版本说明：** 上表列的是解包后的值。[固定版本声明](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L508-L515)实际返回 `Readonly<ShallowRef<SubmissionQueueSnapshot<StateType>>>` 类型的 `entries` 与 `ComputedRef<number>` 类型的 `size`。示例把这两个 ref 解构为顶层变量，所以 Vue 模板会自动解包。若保留普通对象 `queue`，应在条件和循环中写 `queue.size.value` 与 `queue.entries.value`。参见 [Vue 模板中的 ref 解包规则](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#caveat-when-unwrapping-in-templates)。`cancel(id)` 和 `clear()` 的 Promise 返回类型与上表一致。

## 取消、清空和切换线程 {#cancelling-clearing-and-thread-switches}

- `cancel(id)` 会移除单个条目，被移除的运行不会派发。
- `clear()` 会清空队列，但不会影响正在执行的运行。如需同时中止正在执行的工作，请配合 `stream.stop()`。
- 切换 `threadId` 时会清空队列，因为排队的提交属于此前的线程，不应派发到新线程。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useSubmissionQueue`](https://reference.langchain.com/javascript/langchain-vue/useSubmissionQueue)

### 接口 {#interfaces}

- [`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-vue/UseSubmissionQueueReturn)：提交队列的响应式访问接口。已有运行进行时，用 multitaskStrategy: "enqueue" 提交会向队列添加条目。多次调用共享响应式引用。
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueEntry)：一项排队等待派发的提交。

### 类型别名 {#types}

- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubmissionQueueSnapshot)：队列的只读快照，由队列存储直接提供。调用方不应修改此数组。
