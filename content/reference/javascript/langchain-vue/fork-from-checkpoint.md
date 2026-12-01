---
title: "从检查点分叉和编辑"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-vue/fork-from-checkpoint"
descriptionZh: "从指定消息的父检查点分叉，编辑用户输入或重试一次回复。"
status: "translated"
qualifiedName: "@langchain/vue/fork-from-checkpoint"
version: "1.2.14"
sourceDate: "2026-11-14"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE"
---

# 从检查点分叉和编辑

> `@langchain/vue`

在此接口中，分叉就是**从某条消息的父检查点提交输入**。先选择一条消息，再读取其父检查点，并以该检查点为起点提交新输入。

> **进一步了解：** 关于分支聊天与时间回溯的交互设计，请参阅[分支聊天](https://docs.langchain.com/oss/javascript/langchain/frontend/branching-chat)和[时间回溯](https://docs.langchain.com/oss/javascript/langchain/frontend/time-travel)文档。

## 工作原理 {#mental-model}

需要配合使用两个接口：

1. **[`useMessageMetadata(stream, msgId)`](https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata)**：为指定消息返回 `{ parentCheckpointId }`，加载完成前返回 `undefined`。参见[**选择器**](https://reference.langchain.com/javascript/langchain-vue/selectors)。
2. **`submit(input, { forkFrom })`**：提交一次新运行，以 [`forkFrom`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions) 作为初始检查点，取代该检查点之后线程原有的后续内容。

选择消息并读取它的**父**检查点后，就可以从该位置提交新输入。新一轮对话会成为该线程的正式后续；分叉点之后原来的消息将被替代。

## 示例：编辑一轮用户输入 {#example-edit-a-user-turn}

```vue
<script setup lang="ts">
import { computed, type PropType } from "vue";
import { HumanMessage, type BaseMessage } from "@langchain/core/messages";
import { useMessageMetadata, useStreamContext } from "@langchain/vue";

const props = defineProps({
  message: { type: Object as PropType<BaseMessage>, required: true },
  newContent: { type: String, required: true },
});

const stream = useStreamContext();
const messageId = computed(() => props.message.id);
const metadata = useMessageMetadata(stream, messageId);

function saveEdit() {
  const forkFrom = metadata.value?.parentCheckpointId;
  if (!forkFrom) return;
  void stream.submit({ messages: [new HumanMessage(props.newContent)] }, { forkFrom });
}
</script>

<template>
  <button :disabled="!metadata?.parentCheckpointId" @click="saveEdit">Save edit</button>
</template>
```

## 示例：重试一轮 AI 回复 {#example-retry-an-ai-turn}

要重试最近一轮 AI 回复，从**紧挨着这条回复之前的用户消息**的父检查点分叉，并再次提交相同的输入：

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useMessageMetadata, useStreamContext } from "@langchain/vue";

const stream = useStreamContext();
const lastHuman = computed(() =>
  [...stream.messages.value].reverse().find((m) => m.type === "human"),
);
const metadata = useMessageMetadata(stream, () => lastHuman.value?.id);

function retry() {
  const forkFrom = metadata.value?.parentCheckpointId;
  if (!forkFrom || !lastHuman.value) return;
  void stream.submit({ messages: [lastHuman.value] }, { forkFrom });
}
</script>

<template>
  <button :disabled="!metadata?.parentCheckpointId || !lastHuman" @click="retry">Retry</button>
</template>
```

## API 参考 {#api-reference}

### 函数 {#functions}

- [`useMessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata)：按消息 ID 读取元数据，例如该消息首次出现时所在的检查点 parentCheckpointId，适用于分叉或编辑。

### 接口 {#interfaces}

- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-vue/MessageMetadata)：按消息 ID 记录的元数据，通过 useMessageMetadata(stream, messageId) 提供给应用。
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-vue/StreamSubmitOptions)
