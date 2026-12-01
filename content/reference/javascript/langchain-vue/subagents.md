---
title: "子智能体与子图"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/subagents"
descriptionZh: "读取子智能体和子图的发现快照，按需订阅各自的内容。"
status: "translated"
qualifiedName: "@langchain/vue/subagents"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 子智能体与子图

> `@langchain/vue`

系统会**立即发现**子智能体和子图，但**按需订阅**其流。根组合式函数通过 `stream.subagents`、`stream.subgraphs` 和 `stream.subgraphsByNode` 维护轻量的身份快照。要渲染某个子智能体的内容，将它的快照传给配套选择器即可。该订阅只覆盖此子智能体的命名空间，并按引用计数管理。

> **进一步了解：** 关于深度智能体的界面设计，请参阅 [Deep Agents 前端文档](https://docs.langchain.com/oss/javascript/deepagents/frontend/overview)。

> **可运行示例：** [流式传输示例集](https://github.com/langchain-ai/streaming-cookbook)中的 `streaming` 包提供了 `subagents:*`、`subagent-status:*` 和 `subgraphs:*` 脚本；[`a2ui`](https://github.com/langchain-ai/streaming-cookbook/tree/main/typescript/a2ui) 应用实时渲染 Deep Agent 的输出。

## 发现快照 {#discovery-snapshots}

根组合式函数始终可以提供子智能体和子图的身份信息：

```ts
interface SubagentDiscoverySnapshot {
  readonly id: string; // tool-call id that spawned it
  readonly name: string; // "researcher", "writer", …
  readonly namespace: readonly string[];
  readonly parentId: string | null;
  readonly depth: number;
  readonly status: "pending" | "running" | "complete" | "error";
}
```

子图快照包含同样的元数据，以及产生该子图的节点 ID：

```ts
interface SubgraphDiscoverySnapshot {
  readonly id: string;
  readonly namespace: readonly string[];
  readonly nodeId: string;
  readonly status: "pending" | "running" | "complete" | "error";
}
```

根组合式函数提供三个发现映射。在 `<script setup>` 中，它们都是 Vue ref，应通过 `.value` 读取；模板会自动解包：

- `stream.subagents.value`：以 ID 为键、以 [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubagentDiscoverySnapshot) 为值的 `ReadonlyMap`。
- `stream.subgraphs.value`：以 ID 为键、以 [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubgraphDiscoverySnapshot) 为值的 `ReadonlyMap`。
- `stream.subgraphsByNode.value`：收录相同的子图快照，但以产生子图的图节点为键。

服务器发出发现事件时，映射实时更新，且不需要为每个子智能体单独开启订阅。

## 渲染子智能体的内容 {#rendering-subagent-content}

把快照作为 `target` 传给选择器组合式函数。只会为当前实际渲染的子智能体流式传输消息、工具调用和状态值：

```vue
<!-- Researchers.vue -->
<script setup lang="ts">
import { computed } from "vue";
import { useStreamContext } from "@langchain/vue";
import SubagentCard from "./SubagentCard.vue";

const stream = useStreamContext();
const researchers = computed(() =>
  [...stream.subagents.value.values()].filter((s) => s.name === "researcher"),
);
</script>

<template>
  <SubagentCard v-for="sub in researchers" :key="sub.id" :subagent="sub" />
</template>
```

```vue
<!-- SubagentCard.vue -->
<script setup lang="ts">
import { type PropType } from "vue";
import {
  useMessages,
  useStreamContext,
  useToolCalls,
  useValues,
  type SubagentDiscoverySnapshot,
} from "@langchain/vue";

const props = defineProps({
  subagent: {
    type: Object as PropType<SubagentDiscoverySnapshot>,
    required: true,
  },
});

const stream = useStreamContext();
const messages = useMessages(stream, () => props.subagent);
const toolCalls = useToolCalls(stream, () => props.subagent);
const values = useValues<ResearcherState>(stream, () => props.subagent);
</script>

<template>
  <section>
    <header>{{ subagent.name }} — {{ subagent.status }}</header>
    <Bubble v-for="msg in messages" :key="msg.id" :msg="msg" />
    <pre v-for="toolCall in toolCalls" :key="toolCall.id">
      {{ toolCall.name }}: {{ toolCall.status }}
    </pre>
  </section>
</template>
```

订阅在组件挂载时开启；相同 `(channel, namespace)` 的最后一个使用方卸载时关闭。不渲染某个子智能体内容的组件不会为它产生网络流量，这是此设计节省传输开销的关键。

### 筛选子智能体 {#filtering-subagents}

要按状态或名称查找子智能体，可以直接筛选发现映射：

```ts
const active = computed(() =>
  [...stream.subagents.value.values()].filter((s) => s.status === "running"),
);
const researcher = computed(() =>
  [...stream.subagents.value.values()].find((s) => s.name === "researcher"),
);
```

## 子图 {#subgraphs}

子图快照的用法相同。`subgraphsByNode` 映射便于组织嵌套图的可视化布局：

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useStreamContext } from "@langchain/vue";

const stream = useStreamContext();
const subgraphsByNode = computed(() => [...stream.subgraphsByNode.value]);
</script>

<template>
  <div v-for="[nodeId, subgraphs] in subgraphsByNode" :key="nodeId">
    <h3>{{ nodeId }}</h3>
    <SubgraphCard v-for="subgraph in subgraphs" :key="subgraph.id" :subgraph="subgraph" />
  </div>
</template>
```

## API 参考 {#api-reference}

### 接口 {#interfaces}

- [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubagentDiscoverySnapshot)：线程内子智能体的轻量发现记录，由根订阅的 tools 和 lifecycle 通道填充；内容投影按需打开。
- [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-vue/SubgraphDiscoverySnapshot)：线程内子图的轻量发现记录。

### 类型别名 {#types}

- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-vue/InferSubagentStates)：从 DeepAgent 推断由子智能体名称到状态类型的映射。其他输入则返回 DefaultSubagentStates。
