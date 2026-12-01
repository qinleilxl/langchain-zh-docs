---
title: assign
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/assign
descriptionZh: "在此 Runnable 的字典输出中添加新字段，返回新的 Runnable。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/assign"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L637
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
assign(
  mapping: RunnableMapLike<Record<string, unknown>, Record<string, unknown>>
): Runnable;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

在此 Runnable 的字典输出中添加新字段，返回新的 Runnable。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `mapping` {#mapping}

类型：`RunnableMapLike<Record<string, unknown>, Record<string, unknown>>`。

要写入输出字典的字段与对应的计算规则。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)。

## 返回值 {#returns}

返回一个将新增字段写入输出字典的 Runnable。

相关类型：[`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

