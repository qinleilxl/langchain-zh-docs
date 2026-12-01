---
title: call
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/call
descriptionZh: "使用参数调用工具。此方法已弃用，请改用 invoke()。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/call"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L541
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
async call<
  TArg extends StructuredToolCallInput<SchemaT, SchemaInputT>,
  TConfig extends ToolRunnableConfig | undefined,
>(
  arg: TArg,
  configArg?: TConfig,
  tags?: string[]
): Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

使用参数调用工具。此方法已弃用，请改用 `invoke()`。

**已弃用。** 请改用 `invoke()`。上游注释将计划移除的版本写为 `0.3.0`；该方法仍存在于这里固定的 `1.4.1` 源码。

## 参数 {#parameters}

### `arg` {#arg}

类型：`TArg`。

交给工具的输入值。

### `configArg` {#configArg}

类型：`TConfig`。

本次工具调用的可选配置。

### `tags` {#tags}

类型：`string[]`。

这次运行使用的可选标签。

## 返回值 {#returns}

返回解析为工具输出的 Promise。配置或输入中包含工具调用 ID 时，通常得到 `ToolMessage`；具体类型取决于 `ToolReturnType`。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolReturnType`](https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType)、[`NonNullable`](https://www.typescriptlang.org/docs/handbook/utility-types.html#nonnullabletype)。

