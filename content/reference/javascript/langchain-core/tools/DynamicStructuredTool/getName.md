---
title: getName
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/getName
descriptionZh: "返回此 Runnable 的名称，可为名称附加后缀。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/getName"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L139
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
getName(suffix?: string): string;
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

返回此 Runnable 的名称，可为名称附加后缀。

此成员继承自 [`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)。

## 参数 {#parameters}

### `suffix` {#suffix}

类型：`string`。

追加到 Runnable 名称的可选后缀。

## 返回值 {#returns}

返回名称字符串。提供 `suffix` 时，将其附在名称末尾。

