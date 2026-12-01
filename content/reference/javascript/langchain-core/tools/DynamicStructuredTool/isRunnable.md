---
title: isRunnable
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/isRunnable
descriptionZh: "判断传入的值是否为 Runnable。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/isRunnable"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1196
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
static isRunnable(thing: any): thing is Runnable;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

判断传入的值是否为 Runnable。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `thing` {#thing}

类型：`any`。

要判断是否为 Runnable 的值。

## 返回值 {#returns}

返回 TypeScript 类型谓词 `thing is Runnable`。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

