---
title: withConfig
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/withConfig
descriptionZh: "将配置绑定到 Runnable 并返回新的 Runnable。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/withConfig"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L176
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
withConfig(
  config: Partial<CallOptions>
): Runnable<RunInput, RunOutput, CallOptions>;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

将配置绑定到 Runnable 并返回新的 Runnable。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。签名中的泛型沿用基类或基接口中的声明；具体输入和输出由当前工具类别决定。

## 参数 {#parameters}

### `config` {#config}

类型：`Partial<CallOptions>`。

将绑定到新 Runnable 的配置。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

## 返回值 {#returns}

返回应用了指定配置的 Runnable。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`StructuredToolCallInput`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredToolCallInput)。

