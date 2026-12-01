---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/transform
descriptionZh: "transform() 的默认实现会先缓冲输入，再调用 stream()。如果子类可以在输入仍在生成时就开始输出，应重写此方法。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/transform"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L656
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async *transform(
  generator: AsyncGenerator<RunInput>,
  options: Partial<CallOptions>
): AsyncGenerator<RunOutput>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

`transform()` 的默认实现会先缓冲输入，再调用 `stream()`。如果子类可以在输入仍在生成时就开始输出，应重写此方法。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<StructuredToolCallInput<SchemaT, SchemaInputT>>`。

用于产生输入值的异步生成器。

相关类型：[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

### `options` {#options}

类型：`Partial<CallOptions>`。

传给 Runnable 的运行配置或调用选项。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

## 返回值 {#returns}

返回逐项产生 Runnable 输出的异步生成器。

相关类型：[`AsyncGenerator`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/AsyncGenerator)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure)、[`MessageToolSet`](https://reference.langchain.com/javascript/langchain-core/messages/MessageToolSet)。

