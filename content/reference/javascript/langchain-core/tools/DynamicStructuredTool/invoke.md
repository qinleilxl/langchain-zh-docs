---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/invoke
descriptionZh: "使用传入的参数和配置调用工具。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/invoke"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L175
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async invoke<
  TInput extends StructuredToolCallInput<SchemaT, SchemaInputT>,
  TConfig extends ToolRunnableConfig | undefined,
>(
  input: TInput,
  config?: TConfig
): Promise<ToolReturnType<TInput, TConfig, ToolOutputT>>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

使用传入的参数和配置调用工具。

传入 `ToolCall` 时，工具使用其 `args`，并保留调用记录；也可以直接传入符合该工具输入模式的值。

## 参数 {#parameters}

### `input` {#input}

类型：`TInput`。

传给工具的输入。

### `config` {#config}

类型：`TConfig`。

工具的可选运行配置。

## 返回值 {#returns}

返回 Promise。工作流使用 `ToolCall` 或通过配置携带工具调用 ID 时，通常生成 `ToolMessage`；其他情况下返回工具原始输出。符合 `DirectToolOutput` 的值直接传出。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolReturnType`](https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType)。

