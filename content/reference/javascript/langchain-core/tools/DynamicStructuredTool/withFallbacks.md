---
title: withFallbacks
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/withFallbacks
descriptionZh: "根据当前 Runnable 创建一个新 Runnable。首次调用失败时，按传入的后备 Runnable 继续尝试。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/withFallbacks"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L193
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
withFallbacks(
  fields:
    | {
        fallbacks: Runnable<RunInput, RunOutput>[];
      }
    | Runnable<RunInput, RunOutput>[]
): RunnableWithFallbacks<RunInput, RunOutput>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

根据当前 Runnable 创建一个新 Runnable。首次调用失败时，按传入的后备 Runnable 继续尝试。

可直接传入后备 Runnable 数组，也可以传入带有 `fallbacks` 属性的配置对象。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `fields` {#fields}

用于配置此操作的对象。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回支持按顺序尝试后备项的 `RunnableWithFallbacks`。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`RunnableWithFallbacks`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks)。

