---
title: call
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface/call
descriptionZh: "使用参数调用工具。此方法已弃用，请改用 invoke()。"
status: translated
qualifiedName: "@langchain/core/tools/ToolInterface/call"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L326
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
call<
  TArg extends StructuredToolCallInput<SchemaT, SchemaInputT>,
  TConfig extends ToolRunnableConfig | undefined,
>(
  arg: TArg,
  callbacks?: TConfig
): Promise<ToolReturnType<NonNullable<TArg>, TConfig, ToolOutputT>>;
```

此条目属于 [`ToolInterface`](https://reference.langchain.com/javascript/langchain-core/tools/ToolInterface)。

使用参数调用工具。此方法已弃用，请改用 `invoke()`。

**已弃用。** 请改用 `invoke()`。上游注释将计划移除的版本写为 `0.3.0`；该方法仍存在于这里固定的 `1.4.1` 源码。

## 参数 {#parameters}

### `arg` {#arg}

类型：`TArg`。

工具输入，可以是字符串、`undefined`，或符合该工具输入模式的值。

### `callbacks` {#callbacks}

类型：`TConfig`。

工具的可选回调。

## 返回值 {#returns}

返回解析为工具输出的 Promise。配置或输入中包含工具调用 ID 时，通常得到 `ToolMessage`；具体类型取决于 `ToolReturnType`。

相关类型：[`ToolRunnableConfig`](https://reference.langchain.com/javascript/langchain-core/tools/ToolRunnableConfig)、[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Promise`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)、[`ToolReturnType`](https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType)、[`NonNullable`](https://www.typescriptlang.org/docs/handbook/utility-types.html#nonnullabletype)。

