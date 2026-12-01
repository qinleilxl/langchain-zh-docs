---
title: "AnyStream"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/AnyStream"
descriptionZh: "在不直接读取状态值时，用作可接收不同具体流类型的句柄。"
status: "translated"
qualifiedName: "@langchain/react/AnyStream"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L421"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# AnyStream

> `@langchain/react`

这是擦除了具体类型信息的流句柄。辅助函数或包装组件只需将 `stream` 传给 `useMessages`、`useChannel` 等选择器 Hook 而不直接读取 `values` 时，可以用这个类型声明参数。

任何有完整类型信息的 `UseStreamReturn<T, I, C>` 都可以赋值给 `AnyStream`。只把三个泛型参数拓宽为 `any` 还不够：协变位置上根据 `T` 计算出的成员类型，不会因为传入 `any` 就化为顶类型。具体来说，`toolCalls: InferToolCalls<any>[]` 会解析为 `AssembledToolCall<string, …, never>[]`。输出位置的 `never` 比具体句柄的 `AssembledToolCall<…, unknown>[]` 更窄，导致具体句柄无法赋值，每次调用 `useToolCalls(stream)` 都得写 `as AnyStream`。`values` 和 `~stateType`（经 `InferStateType<any>` 计算得出）也有同样的问题。这里将这些成员覆盖为各自最宽的形式，使擦除类型后的句柄成为所有具体 `UseStreamReturn` 的超类型。

## 签名 {#signature}

```javascript
AnyStream: Omit<UseStreamReturn<any, any, any>, "toolCalls" | "values" | "~stateType"> & __type
```

## 示例 {#examples}

```tsx
function SubgraphCard({ stream, subgraph }: {
  stream: AnyStream;
  subgraph: SubgraphDiscoverySnapshot;
}) {
  const messages = useMessages(stream, subgraph);
  return <Feed messages={messages} />;
}
```
