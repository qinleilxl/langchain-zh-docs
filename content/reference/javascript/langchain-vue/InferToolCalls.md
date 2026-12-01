---
title: InferToolCalls
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/InferToolCalls
descriptionZh: 从智能体的品牌类型或 LangChain 工具数组推断 AssembledToolCall 句柄的可辨识联合类型；无法推断时使用无具体类型的默认句柄。
status: translated
qualifiedName: @langchain/vue/InferToolCalls
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L86
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# InferToolCalls

> `@langchain/vue` 类型别名

从智能体的品牌类型或 LangChain 工具数组推断 `AssembledToolCall` 句柄的可辨识联合类型；无法推断时使用无具体类型的默认句柄。

在工具调用界面中传入 `typeof agent` 或 `typeof tools`，可按 `name` 缩小类型后读取 `args`，也就是 `input` 的别名。

## 签名 {#signature}

```typescript
export type InferToolCalls<T> = T extends readonly unknown[]
  ? AssembledToolCallFromTool<T[number]>
  : ExtractAgentConfig<T>["Tools"] extends infer Tools extends
        readonly unknown[]
    ? InferToolCalls<T> extends infer TC
      ? TC extends { name: string; args: Record<string, unknown> }
        ? AssembledFromMessageToolCall<TC, Tools>
        : AssembledToolCall
      : AssembledToolCall
    : AssembledToolCall;
```

签名使用固定源码中的完整类型结构。 SDK 源码将它定义为 `InferAssembledToolCalls`，Vue 包以 `InferToolCalls` 为名导出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types-inference.ts#L86)。
