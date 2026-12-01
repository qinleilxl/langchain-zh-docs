---
title: "respond"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/respond"
descriptionZh: "将响应负载发回中断所在的命名空间，恢复一条待处理的协议中断。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/respond"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L327"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# respond

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-respond-2)。

将响应负载发回中断所在的命名空间，恢复一条待处理的协议中断。

省略 `options.interruptId` 时，从最新到最旧遍历 `getThread()?.interrupts`，选择第一条未被之前的 `respond()` 处理过的中断。它可能在根图或子图中，不一定是只包含根中断的 `interrupts[0]`。只有一条中断待处理时可以省略 ID；有多条时应明确传入 `options.interruptId`。省略 `options.namespace` 时，会根据 ID 从 `getThread()?.interrupts` 查到命名空间，只有找不到该 ID 才回退到根命名空间 `[]`。

还可传入 `options.config` 和 `options.metadata`，把模型、用户上下文、触发来源或测试标记等运行配置和元数据传给恢复后的运行。这与 `submit()` 的用法相同。

传入 `options.update` 或 `options.goto` 可在**恢复中断的同一个超步**更新状态或跳转到指定节点，对应 LangGraph 的 `Command(resume, update, goto)`。恢复后的运行只生成一个包含这些变更的检查点。这样，人在回路的审批卡片可以在回复中断时把消息写入状态，不需要单独写入状态或生成中间检查点，也能避免界面闪动。消息可使用普通字典或 `@langchain/core` 的 `BaseMessage` 实例，序列化规则与 `submit()` 相同。

## 签名 {#signature}

```javascript
respond(response: unknown, options?: StreamRespondOptions<ConfigurableType>): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="response"></span>`response` | `unknown` | 是 | 发送给待处理中断的响应负载。 |
| <span id="options"></span>`options` | `StreamRespondOptions<ConfigurableType>` | 否 | 可指定中断 ID、命名空间、运行配置和元数据，也可同时更新状态或跳转。 |

## 返回值 {#returns}

`Promise<void>`

## 示例 {#examples}

### 示例 1：单个待处理中断 {#example-1}

```tsx
// Single pending interrupt
await stream.respond({ approved: true });
```

### 示例 2：恢复中断并同时更新状态 {#example-2}

```tsx
// Resolve the interrupt AND push the card's message into state atomically
await stream.respond({ approved: true }, {
  update: { messages: [{ type: "ai", content: "Approved by reviewer." }] },
});
```

### 示例 3：用 BaseMessage 实例更新状态 {#example-3}

```tsx
// `update` also accepts BaseMessage instances, like `submit()`
import { AIMessage } from "@langchain/core/messages";
await stream.respond({ approved: true }, {
  update: { messages: [new AIMessage("Approved by reviewer.")] },
});
```

### 示例 4：携带运行配置和元数据 {#example-4}

```tsx
// Resume carrying run config + metadata
await stream.respond({ approved: true }, {
  config: { configurable: { model: "gpt-4o" } },
  metadata: { source: "ui" },
});
```

### 示例 5：逐个处理根中断 {#example-5}

```tsx
// Multiple root interrupts — one at a time
stream.interrupts.map((intr) => (
  <button
    key={intr.id}
    onClick={() =>
      void stream.respond({ approved: true }, { interruptId: intr.id! })
    }
  />
));
```

### 示例 6：根据 ID 解析嵌套中断的命名空间 {#example-6}

```tsx
// Nested interrupt — namespace resolved from the id
const thread = stream.getThread();
thread?.interrupts.map((entry) => (
  <button
    key={entry.interruptId}
    onClick={() =>
      void stream.respond(buildResponse(entry.payload), {
        interruptId: entry.interruptId,
      })
    }
  />
));
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L327)。
