---
title: SelectorTarget
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/SelectorTarget
descriptionZh: 选择器组合式函数可以接收的目标。
status: translated
qualifiedName: @langchain/vue/SelectorTarget
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L77
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# SelectorTarget

> `@langchain/vue` 类型别名

选择器组合式函数可以接收的目标。调用方可传入：

- `undefined` 或 `null`：读取始终可用的根命名空间存储，无须另外订阅。
- `SubagentDiscoverySnapshot`，例如 `stream.subagents.value.get(...)` 的结果。
- `SubgraphDiscoverySnapshot`，例如 `stream.subgraphs.value.get(...)` 的结果。
- 显式的命名空间对象 `{ namespace: string[] }`。
- 直接传入 `string[]`。

## 签名 {#signature}

```typescript
export type SelectorTarget =
  | undefined
  | null
  | readonly string[]
  | { namespace: readonly string[] }
  | SubagentDiscoverySnapshot
  | SubgraphDiscoverySnapshot;
```

以上签名保留固定源码中的完整类型结构。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L77)。
