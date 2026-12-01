---
title: "中断与无界面工具"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/interrupts"
descriptionZh: "读取、恢复和批量处理图中断，并注册客户端无界面工具。"
status: "translated"
qualifiedName: "@langchain/vue/interrupts"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 中断与无界面工具

> `@langchain/vue`

中断会暂停图执行并等待输入。`@langchain/vue` 通过根组合式函数提供这些中断，允许应用主动恢复，也可使用已注册的无界面工具实现自动处理工具中断。

> **进一步了解：** 关于人在回路（HITL）的交互设计，请参阅[人在回路文档](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop)。

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 [`streaming`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/streaming) 包包含 `hitl:*` 脚本，演示了如何在中断时暂停，并用 `Command` 恢复运行。

## 读取中断 {#reading-interrupts}

根组合式函数提供最新中断和完整的中断列表。每项都是 SDK 的 `Interrupt<TValue>` 对象：

```ts
interface Interrupt<TValue = unknown> {
  id?: string;
  value?: TValue; // your interrupt payload lives here
}
```

使用 `useStream` 的第二个泛型参数指定载荷类型：

```vue
<script setup lang="ts">
import { useStream } from "@langchain/vue";
import type { BaseMessage } from "@langchain/core/messages";

const stream = useStream<
  { messages: BaseMessage[] },
  { question: string } // InterruptType
>({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});

function onResume() {
  void stream.respond("Approved");
}
</script>

<template>
  <div v-if="stream.interrupt">
    <p>{{ stream.interrupt.value.question }}</p>
    <button @click="onResume">Approve</button>
  </div>
</template>
```

`stream.interrupt` 对应 `stream.interrupts[0]`，即为界面便捷访问而单独提供的最新**根命名空间**中断。省略目标时，`respond()` 不一定选择这一项，具体规则见下文。

## 脚本与模板中的访问方式 {#script-vs-template-access}

与 React 不同，Vue 使用 `ShallowRef` 或 `ComputedRef` 包装流中的响应式字段。因此，在 `<script setup>` 中读取中断**载荷**时，要多读一层 `.value`。

| 位置 | 访问方式 | 得到的值 |
| --- | --- | --- |
| `<template>` | `stream.interrupt.value.question` | 载荷的 `question` 字段 |
| `<script setup>` | `stream.interrupt.value?.value` | 完整的载荷对象 |
| `<script setup>`（推荐） | `computed(() => stream.interrupt.value?.value)` | 响应式载荷 |

模板会自动解包流句柄上的 Vue ref，所以第一层 `.value` 读取的是 SDK 的 `Interrupt.value` 载荷。脚本中的第一层 `.value` 则会解包 Vue 的 `ComputedRef`，得到 `Interrupt` 对象；再读**第二层** `.value` 才能取得载荷：

```vue
<script setup lang="ts">
import { computed } from "vue";

const question = computed(() => stream.interrupt.value?.value?.question);

// Wrong in script: this is the Interrupt wrapper, not the payload.
// const question = stream.interrupt.value?.question;
</script>
```

对于需要渲染或传给处理函数的值，建议使用 `computed`，既能保持载荷的响应性，也不必反复解包两层。

> **Vue 版本说明：** [`useStream` 的对应版本实现](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L717-L749) 返回的是普通对象，不会替你解包其中的 ref。 在未解构的示例里，`v-if="stream.interrupt"` 判断的是 ref 对象本身，不能判断是否有中断；`stream.interrupt.value.question` 也少读了一层载荷。应先定义顶层计算值 `const question = computed(() => stream.interrupt.value?.value?.question)`，并在模板使用 `question`，或显式访问嵌套的 `.value`。详见 [Vue 模板中的 ref 解包规则](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#caveat-when-unwrapping-in-templates)。

## 人在回路（HITL） {#human-in-the-loop-hitl}

使用 LangChain 的 [`humanInTheLoopMiddleware`](https://docs.langchain.com/oss/javascript/langchain/middleware/human-in-the-loop) 时，中断载荷是 `HITLRequest`，包含操作请求、审核配置和允许的决策。请从 `langchain` 导入类型，再在脚本中用 `stream.interrupt.value?.value` 解包载荷：

```vue
<script setup lang="ts">
import { computed, ref } from "vue";
import { useStream } from "@langchain/vue";
import { AIMessage, HumanMessage, type HITLRequest, type HITLResponse } from "langchain";
import type { BaseMessage } from "@langchain/core/messages";

const stream = useStream<{ messages: BaseMessage[] }, HITLRequest>({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});

const isProcessing = ref(false);
const hitlRequest = computed(() => stream.interrupt.value?.value as HITLRequest | undefined);
const actionRequests = computed(() => hitlRequest.value?.actionRequests ?? []);

async function onApprove() {
  if (!hitlRequest.value) return;
  isProcessing.value = true;
  try {
    const resume: HITLResponse = {
      decisions: actionRequests.value.map(() => ({ type: "approve" })),
    };
    await stream.respond(resume);
  } finally {
    isProcessing.value = false;
  }
}
</script>

<template>
  <div v-for="msg in stream.messages" :key="msg.id">
    <div v-if="HumanMessage.isInstance(msg)">{{ msg.text }}</div>
    <div v-else-if="AIMessage.isInstance(msg) && msg.text">{{ msg.text }}</div>
  </div>

  <div v-if="hitlRequest && actionRequests.length > 0 && !isProcessing">
    <!-- render ApprovalCard per actionRequests[i] -->
    <button @click="onApprove">Approve</button>
  </div>
</template>
```

请将已解包的载荷 `hitlRequest` 用于 `:disabled`、`:placeholder` 和条件渲染。不要直接拿 `stream.interrupt` 做这些判断：它始终是 ref 对象，即便没有待处理的中断，布尔值也为真。

## 恢复中断 {#resuming-an-interrupt}

如果只有一个中断待处理，调用 `stream.respond(value)`：

```ts
void stream.respond({ approved: true });
```

如果可能同时有多个中断，请明确指定目标。

## 多个待处理中断 {#multiple-pending-interrupts}

省略 `options.interruptId` 时，`respond()` 会按**从新到旧**的顺序遍历 `stream.getThread()?.interrupts`，恢复第一个尚未被之前的 `respond()` 调用处理的 `interruptId`。

该列表同时包括根图和子图中的中断，不同于只反映根命名空间的 `stream.interrupt` 或 `stream.interrupts[0]`。

| 访问接口 | 包含内容 | 用途 |
| --- | --- | --- |
| `stream.interrupts` | 根命名空间中的中断（`{ id, value }`） | 渲染根图的人在回路界面 |
| `stream.getThread()?.interrupts` | 协议层的所有中断（`{ interruptId, payload, namespace }`） | 为 `respond()` 确定目标和命名空间 |

根命名空间中存在多个待处理中断时，按 ID 指定目标：

```ts
for (const intr of stream.interrupts.value) {
  await stream.respond({ approved: true }, { interruptId: intr.id! });
}
```

## 子图中断与命名空间 {#subgraph-interrupts-and-namespace}

子智能体或嵌套图中的中断会携带**非空**协议 `namespace` 元组，例如 `["task:research"]`。恢复时，服务器会验证它。请从线程流的中断条目读取 `namespace`，不要根据界面状态猜测：

```ts
const thread = stream.getThread();

for (const entry of thread?.interrupts ?? []) {
  await stream.respond(buildResponse(entry.payload), {
    interruptId: entry.interruptId,
    namespace: entry.namespace,
  });
}
```

对于子图中断，要同时传入 `interruptId` 和 `namespace`。省略 `namespace` 时会假定中断位于根命名空间（`[]`）；如果实际位于子图，服务器会拒绝恢复请求。

## `respond(response, options?)` {#respondresponse-options}

| `options.interruptId` | 行为 |
| --- | --- |
| 省略 | 使用 `getThread()?.interrupts` 中最新的未处理中断。只有一项待处理时可安全使用。 |
| 指定 `interruptId` | 在根命名空间（`namespace: []`）恢复该 ID 对应的中断。 |
| 同时指定 `interruptId` 与 `namespace` | 在指定的子图命名空间恢复该中断。中断不在根图时必须同时传入。 |

`options.config` 和 `options.metadata` 会并入负责恢复的运行，与传给 `submit()` 的 `config` 和 `metadata` 相同。

## `respondAll(responsesById, options?)` {#respondallresponsesbyid-options}

当一次运行因**同一检查点上的多个中断**而暂停时（例如多个并行的工具授权提示），请用 `respondAll` 在一条命令内同时恢复。依次调用 `respond()` 会失败：第一次恢复后运行就已开始，剩下的调用将找不到可响应的中断状态。

```ts
// Distinct payloads per interrupt:
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});

// Same payload to every pending interrupt:
await stream.respondAll(
  Object.fromEntries(stream.interrupts.value.map((i) => [i.id!, { approved: true }])),
);
```

## 停止运行 {#stopping-a-run}

`stream.stop()` 中止正在进行的运行。传输的 `AbortController` 会触发；`messages` 和 `toolCalls` 投影不再接收增量数据，`values` 将与服务器的权威快照同步。可以无条件调用，没有活动运行时它不会执行操作。

```vue
<button :disabled="!stream.isLoading" @click="() => void stream.stop()">
  Stop
</button>
```

## 无界面工具 {#headless-tools}

在组合式函数上注册工具实现后，SDK 会用处理函数的返回值自动恢复匹配的中断。用户无需看到工具中断，也不必主动处理：

```ts
import { useStream } from "@langchain/vue";
import { tool } from "@langchain/core/tools";
import { z } from "zod";

const getCurrentLocation = tool(async () => ({ latitude: 47.61, longitude: -122.33 }), {
  name: "get_current_location",
  description: "Get the user's current location",
  schema: z.object({}),
});

const stream = useStream({
  assistantId: "deep-agent",
  apiUrl: "http://localhost:2024",
  tools: [getCurrentLocation],
  onTool: (event) => {
    if (event.type === "error") console.error(event.error);
  },
});
```

`onTool` 生命周期事件：

| `event.type` | 说明 |
| --- | --- |
| `start` | SDK 找到了与中断匹配的已注册工具。 |
| `success` | 工具已返回结果，运行即将恢复。 |
| `error` | 工具抛出异常，错误会传回服务器。 |

> **版本说明：** 上表保留了官方指南的字段名。本页所对应版本的 [`ToolEvent` 类型](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L72) 使用 `phase`，而不是 `type`。

SDK 会自动去重。即使同一个中断被观察到两次（例如在 `<StrictMode>` 下），也只会调用工具一次。

## 底层辅助函数 {#lower-level-helpers}

对于自定义中断路由、后台工作进程或测试等更复杂的组合用法，SDK 还导出了 [`flushPendingHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/flushPendingHeadlessToolInterrupts)、[`findHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/findHeadlessTool)、[`handleHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/handleHeadlessToolInterrupt)、[`executeHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/executeHeadlessTool)、[`headlessToolResumeCommand`](https://reference.langchain.com/javascript/langchain-vue/headlessToolResumeCommand)、[`applyHeadlessToolResumeCommand`](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L287)，以及用于识别、解析或过滤中断的 [`isHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/isHeadlessToolInterrupt)、[`parseHeadlessToolInterruptPayload`](https://reference.langchain.com/javascript/langchain-vue/parseHeadlessToolInterruptPayload) 和 [`filterOutHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/filterOutHeadlessToolInterrupts)。`useStream` 内部也使用这些底层函数处理 `tools` 和 `onTool`。其中 `applyHeadlessToolResumeCommand` 由 `@langchain/langgraph-sdk` 导出；本页对应版本的 `@langchain/vue` 不直接导出它。

## API 参考 {#api-reference}

### 函数 {#functions}

- [`findHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/findHeadlessTool)
- [`executeHeadlessTool`](https://reference.langchain.com/javascript/langchain-vue/executeHeadlessTool)
- [`handleHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/handleHeadlessToolInterrupt)
- [`flushPendingHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/flushPendingHeadlessToolInterrupts)：从 `values` 载荷中找出新出现的无界面工具中断，执行工具并恢复运行。
- [`isHeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/isHeadlessToolInterrupt)
- [`parseHeadlessToolInterruptPayload`](https://reference.langchain.com/javascript/langchain-vue/parseHeadlessToolInterruptPayload)：解析图中无界面工具中断的 `value`。
- [`filterOutHeadlessToolInterrupts`](https://reference.langchain.com/javascript/langchain-vue/filterOutHeadlessToolInterrupts)：从面向用户的中断列表中剔除无界面工具的中断。
- [`headlessToolResumeCommand`](https://reference.langchain.com/javascript/langchain-vue/headlessToolResumeCommand)

### 接口 {#interfaces}

- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-vue/HeadlessToolImplementation)：headlessTool.implement(...) 返回的客户端实现。
- [`ToolEvent`](https://reference.langchain.com/javascript/langchain-vue/ToolEvent)
- [`HeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-vue/HeadlessToolInterrupt)：由仅提供模式的无界面 tool({ ... }) 重载发出的中断载荷；可归一化 JavaScript 的 toolCall 与 Python 的 tool_call。

### 类型别名 {#types}

- [`OnToolCallback`](https://reference.langchain.com/javascript/langchain-vue/OnToolCallback)
