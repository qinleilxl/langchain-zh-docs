---
title: pick
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/pick
descriptionZh: "从此 Runnable 的字典输出中选取指定键，返回新的 Runnable。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/pick"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L629
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
pick(keys: string | string[]): Runnable;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

从此 Runnable 的字典输出中选取指定键，返回新的 Runnable。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `keys` {#keys}

类型：`string | string[]`。

要从字典输出中选取的键。

## 返回值 {#returns}

返回一个从输出字典选取指定键的 Runnable。

相关类型：[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

