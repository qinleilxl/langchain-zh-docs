---
title: AnyStream
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/AnyStream
descriptionZh: 擦除具体状态等泛型信息的流句柄。
status: translated
qualifiedName: @langchain/vue/AnyStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L398
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# AnyStream

> `@langchain/vue` 类型别名

擦除具体状态等泛型信息的流句柄。适合作为辅助函数或包装组件的参数类型：它们只把 `stream` 转交给选择器组合式函数，不直接读取 `values`。该类型对应 React 的 `AnyStream`。

仅将泛型参数扩大为 `any` 还不够：根据 `T` 计算的成员若出现在协变位置，并不会因为 `T` 是 `any` 就自动变成最宽类型。`toolCalls` 会解析为 `Readonly<ShallowRef<AssembledToolCall<…, never>[]>>`。其中输出类型 `never` 比具体句柄中可能出现的 `unknown` 更窄，导致完整推断的 `useStream<typeof agent>()` 句柄无法赋值给该类型，每次调用 `useToolCalls(stream)` 都需要写 `as AnyStream`。该别名保留 `ShallowRef` 包装，并将 `toolCalls` 与 `values` 覆盖为最宽的形式，因此是每个具体 `UseStreamReturn` 的超类型。

## 签名 {#signature}

```typescript
export type AnyStream = Omit<
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  UseStreamReturn<any, any, any>,
  "toolCalls" | "values"
> & {
  readonly toolCalls: Readonly<ShallowRef<AssembledToolCall[]>>;
  readonly values: Readonly<ShallowRef<unknown>>;
};
```

以上签名保留固定源码中的完整类型结构。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L398)。
