---
title: _mergeObj
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/_mergeObj
descriptionZh: 按值的类型选用相应的合并规则。
status: translated
qualifiedName: "@langchain/core/messages/_mergeObj"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L669
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeObj

字符串直接拼接；两个数组用 `_mergeLists` 合并；对象用 `_mergeDicts` 合并。若只提供了一侧的值，直接返回该值；不适用合并规则的原始值只有在相等时才会被保留。

## 签名 {#signature}

```typescript
export function _mergeObj<T = any>(
  left: T | undefined,
  right: T | undefined,
  options?: MergeDictsOptions
): T | undefined;
```

## 参数 {#parameters}

### `left` {#left}

类型：`T | undefined`。必填。左侧值。

### `right` {#right}

类型：`T | undefined`。必填。右侧值。

### `options` {#options}

类型：[`MergeDictsOptions`](https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions)。可选。指定合并时哪些字段应保留原值。

## 返回值 {#returns}

`T | undefined`。两侧都未提供值时返回 `undefined`。

## 错误 {#throws}

两侧的 `typeof` 结果不一致，或无法按上述规则合并时，抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L669)
