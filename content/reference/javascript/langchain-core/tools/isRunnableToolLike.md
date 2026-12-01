---
title: isRunnableToolLike
kind: function
source: https://reference.langchain.com/javascript/langchain-core/tools/isRunnableToolLike
descriptionZh: "判断值是否由 RunnableToolLike 封装为工具。"
status: translated
qualifiedName: "@langchain/core/tools/isRunnableToolLike"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L420
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export function isRunnableToolLike(tool?: unknown): tool is RunnableToolLike
```

判断传入的值是否为 `RunnableToolLike` 对象。

固定版本先确认值是 Runnable，再检查其构造函数的 `lc_name()` 是否返回 `"RunnableToolLike"`。

## 参数 {#parameters}

### `tool` {#tool}

类型：`unknown`。

要判断是否为 `RunnableToolLike` 的值。

## 返回值 {#returns}

返回类型谓词 `tool is RunnableToolLike`。

相关类型：[`RunnableToolLike`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableToolLike)、[`InteropZodType`](https://reference.langchain.com/javascript/langchain-core/utils/types/InteropZodType)。

