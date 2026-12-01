---
title: TypedToolStrategy
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy
descriptionZh: "为 ToolStrategy 数组加上类型标记，以保留模式对应的类型信息。"
status: translated
qualifiedName: "langchain/browser/TypedToolStrategy"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L444
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

为 ToolStrategy 数组加上类型标记，以保留模式对应的类型信息。

## 签名 {#signature}

```typescript
export interface TypedToolStrategy<T = unknown> extends Array<
  ToolStrategy<any>
> {
  _schemaType?: T;
}
```

为 `ToolStrategy` 数组加上类型标记，以保留模式对应的类型信息。

## 基类 {#bases}

`Array<ToolStrategy<any>>`，其中元素为 [`ToolStrategy`](https://reference.langchain.com/javascript/langchain/index/ToolStrategy)。

## 属性 {#properties}

### `_schemaType` {#member-_schemaType-0}

类型：`T`。可选。

用于保留模式对应的类型信息。

### `[unscopables]` {#member-unscopables-1}

从 `Array` 继承的 `Symbol.unscopables` 属性。

### `length` {#member-length-2}

类型：`number`。

## 方法 {#methods}

### [`[iterator]`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/iterator) {#member-iterator-0}

### [`at`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/at) {#member-at-1}

### [`concat`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/concat) {#member-concat-2}

返回类型：`this`。

### [`copyWithin`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/copyWithin) {#member-copyWithin-3}

### [`entries`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/entries) {#member-entries-4}

### [`every`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/every) {#member-every-5}

### [`fill`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/fill) {#member-fill-6}

### [`filter`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/filter) {#member-filter-7}

### [`find`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/find) {#member-find-8}

### [`findIndex`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/findIndex) {#member-findIndex-9}

### [`flat`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/flat) {#member-flat-10}

### [`flatMap`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/flatMap) {#member-flatMap-11}

### [`forEach`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/forEach) {#member-forEach-12}

### [`includes`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/includes) {#member-includes-13}

### [`indexOf`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/indexOf) {#member-indexOf-14}

### [`join`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/join) {#member-join-15}

### [`keys`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/keys) {#member-keys-16}

### [`lastIndexOf`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/lastIndexOf) {#member-lastIndexOf-17}

### [`map`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/map) {#member-map-18}

### [`pop`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/pop) {#member-pop-19}

### [`push`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/push) {#member-push-20}

### [`reduce`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/reduce) {#member-reduce-21}

### [`reduceRight`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/reduceRight) {#member-reduceRight-22}

### [`reverse`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/reverse) {#member-reverse-23}

### [`shift`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/shift) {#member-shift-24}

### [`slice`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/slice) {#member-slice-25}

### [`some`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/some) {#member-some-26}

### [`sort`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/sort) {#member-sort-27}

### [`splice`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/splice) {#member-splice-28}

### [`toLocaleString`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/toLocaleString) {#member-toLocaleString-29}

### [`toString`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/toString) {#member-toString-30}

### [`unshift`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/unshift) {#member-unshift-31}

### [`values`](https://reference.langchain.com/javascript/langchain/browser/TypedToolStrategy/values) {#member-values-32}

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L444)
