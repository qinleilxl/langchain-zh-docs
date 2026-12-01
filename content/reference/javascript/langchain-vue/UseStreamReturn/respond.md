---
title: respond
kind: method
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respond
descriptionZh: 向中断发生的命名空间发送响应，恢复被中断的运行。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.respond
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L331-L334
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# respond

> `UseStreamReturn` 的方法，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

向中断发生的命名空间发回响应数据，以恢复等待处理的协议中断。

没有传入 `options.interruptId` 时，此方法从最新到最早遍历 `getThread()?.interrupts`，选择第一个尚未通过 `respond()` 处理的中断。它可能来自根图，也可能来自子图，不一定是只包含根层首个中断的 [`interrupt`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/interrupt)。只有一个中断待处理时可以省略 ID，否则应明确传入 `options.interruptId`。若省略 `options.namespace`，则用该 ID 从 `getThread()?.interrupts` 查找命名空间，只有 ID 未知时才回退到根命名空间 `[]`。

通过 `options.update` 或 `options.goto`（也可以同时传入），可让状态更新或定向跳转与恢复操作发生在**同一个超步**。SDK 将它们映射为 LangGraph 的 `Command(resume, update, goto)`。恢复后的运行只生成一个包含这两类变更的检查点。例如，人工审核卡片可以在响应中断时把消息写入状态，不必额外写入状态，也不会出现中间检查点或界面闪烁。消息可以是普通对象，也可以是 `@langchain/core` 的 `BaseMessage` 实例，序列化方式与 [`submit`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/submit) 相同。

如果同一个检查点上有多个待处理的中断，请使用 [`respondAll`](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/respondAll) 一次恢复。

## 签名 {#signature}

```typescript
respond(
  response: unknown,
  options?: StreamRespondOptions<ConfigurableType>
): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `response` | `unknown` | 是 | 要发回的响应数据。 |
| `options` | `StreamRespondOptions<ConfigurableType>` | 否 | 指定中断 ID、命名空间，或随恢复命令更新状态、跳转至指定节点。 |

## 返回值 {#returns}

返回 `Promise<void>`。

## 示例 {#examples}

### 响应一个待处理的中断 {#example-1}

```ts
// Single pending interrupt
await stream.respond({ approved: true });
```

### 在同一操作中处理中断并更新消息 {#example-2}

```ts
// Resolve the interrupt AND push the card's message into state atomically
await stream.respond({ approved: true }, {
  update: { messages: [{ type: "ai", content: "Approved by reviewer." }] },
});
```

### 使用 BaseMessage 实例更新消息 {#example-3}

```ts
// `update` also accepts BaseMessage instances, like `submit()`
import { AIMessage } from "@langchain/core/messages";
await stream.respond({ approved: true }, {
  update: { messages: [new AIMessage("Approved by reviewer.")] },
});
```

### 按 ID 响应根层中断 {#example-4}

```tsx
// Multiple root interrupts
for (const intr of stream.interrupts.value) {
  await stream.respond(decide(intr.value), { interruptId: intr.id! });
}
```

### 根据 ID 找到嵌套中断的命名空间 {#example-5}

```tsx
// Nested interrupt — namespace resolved from the id
const thread = stream.getThread();
for (const entry of thread?.interrupts ?? []) {
  await stream.respond(buildResponse(entry.payload), {
    interruptId: entry.interruptId,
  });
}
```

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-respond-2)。

## 相关类型 {#related-types}

[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L331-L334)。
