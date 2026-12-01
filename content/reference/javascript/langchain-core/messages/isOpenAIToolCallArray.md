---
title: isOpenAIToolCallArray
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isOpenAIToolCallArray
descriptionZh: 检查输入是否为各项都带有数字索引的工具调用数组。
status: translated
qualifiedName: "@langchain/core/messages/isOpenAIToolCallArray"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L433
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isOpenAIToolCallArray

这个类型守卫检查输入是不是数组，并检查每个数组元素的 `index` 是否为数字。它不验证 `id`、`type` 或 `function` 的结构。空数组也能通过检查。

## 签名 {#signature}

```typescript
export function isOpenAIToolCallArray(
  value?: unknown
): value is OpenAIToolCall[];
```

## 参数 {#parameters}

### `value` {#value}

类型：`unknown`。可选。要检查的值。

## 返回值 {#returns}

`value is OpenAIToolCall[]`。传入数组且每项的 `index` 都是数字时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L433)
