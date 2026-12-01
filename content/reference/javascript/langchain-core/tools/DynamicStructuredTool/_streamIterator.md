---
title: _streamIterator
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_streamIterator
descriptionZh: "默认的流式输出实现。支持分块输出的子类应重写此方法。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_streamIterator"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L298
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async *_streamIterator(
  input: RunInput,
  options?: Partial<CallOptions>
): AsyncGenerator<RunOutput>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

默认的流式输出实现。支持分块输出的子类应重写此方法。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `input` {#input}

类型：`StructuredToolCallInput`。

传入本次调用的输入值。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回一个输出异步生成器。

相关类型：[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

