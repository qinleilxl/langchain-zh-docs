---
title: asTool
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/asTool
descriptionZh: "将 Runnable 转换为工具。返回新的 RunnableToolLike 实例，其中包含原 Runnable、工具名称、说明和输入模式。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/asTool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1251
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
asTool<T extends RunInput = RunInput>(fields: {
    name?: string;
    description?: string;
    schema: InteropZodType<T>;
  }): RunnableToolLike<InteropZodType<T | ToolCall>, RunOutput> {
    return convertRunnableToTool<T, RunOutput>(this, fields);
  }
}

export type RunnableBindingArgs<
  RunInput,
  RunOutput,
  CallOptions extends RunnableConfig = RunnableConfig,
> = {
  bound: Runnable<RunInput, RunOutput, CallOptions>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

将 Runnable 转换为工具。返回新的 `RunnableToolLike` 实例，其中包含原 Runnable、工具名称、说明和输入模式。

在 `fields` 中提供工具的输入模式，可同时提供工具名称和用途说明。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `fields` {#fields}

用于配置此操作的对象。

## 返回值 {#returns}

返回封装此 Runnable 的 `RunnableToolLike`。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike)、[`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)、[`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall)。

