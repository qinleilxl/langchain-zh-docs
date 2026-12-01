---
title: useStream
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useStream
descriptionZh: 绑定 React 与第二版流运行时，在根线程上读取消息、值与工具调用。
status: translated
qualifiedName: @langchain/react/useStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L461
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useStream

> `@langchain/react`

将 React 绑定到原生支持 v2 协议的流运行时。

`useStream` 在根线程上提供三种始终可用的投影（`values`、`messages` 和 `toolCalls`），并提供开销较低的子智能体和子图发现映射。若要读取子智能体、子图或任意命名空间内的投影，请使用配套的选择器 Hook：

```tsx
const stream = useStream({ assistantId: "deep-agent" });

// Root messages — always on, already class instances.
stream.messages.map((m) => <Bubble key={m.id} msg={m} />);

// Subagent view — mount = subscribe, unmount = unsubscribe.
function SubagentCard({ subagent }) {
  const messages = useMessages(stream, subagent);
  const toolCalls = useToolCalls(stream, subagent);
  return <>{messages.map(...)}</>;
}
```
第一个泛型参数既可传普通状态类型（`useStream<MyState>()`），也可传已编译的图类型（`useStream<typeof agent>()`）。后一种情况下，`InferStateType` 会从图中提取状态的结构，因此 `stream.values` 的类型始终是状态，而非图类本身。

## 签名 {#signature}

```javascript
useStream<T = Record<string, unknown>, InterruptType = unknown, ConfigurableType extends object = Record<string, unknown>>(options: UseStreamOptions<InferStateType<T>>): UseStreamReturn<T, InterruptType, ConfigurableType>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `options` | `UseStreamOptions<InferStateType<T>>` | 是 |  |

## 返回值 {#returns}

`UseStreamReturn<T, InterruptType, ConfigurableType>`
