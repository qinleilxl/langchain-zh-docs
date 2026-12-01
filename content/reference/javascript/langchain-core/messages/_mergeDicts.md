---
title: _mergeDicts
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/_mergeDicts
descriptionZh: 递归合并两组消息字段。
status: translated
qualifiedName: "@langchain/core/messages/_mergeDicts"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L470
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeDicts

按字段合并两个字典。若只有一侧提供了某个字段值，则使用该值；双方都提供值时，通常拼接字符串、累加数字、递归合并嵌套字典或按内容块规则合并数组。

`type` 字符串保留左侧值。`id`、`name`、`output_version` 和 `model_provider` 采用非空的右侧字符串。其余字符串和数字字段若出现在 `ignoreKeys` 中，也会保留左侧值；默认保留 `index`、`created` 和 `timestamp`。

## 签名 {#signature}

```typescript
export function _mergeDicts(
  left: Record<string, any> | undefined,
  right: Record<string, any> | undefined,
  options?: MergeDictsOptions
): Record<string, any> | undefined;
```

## 参数 {#parameters}

### `left` {#left}

类型：`Record<string, any> | undefined`。必填。作为合并起点的字典。

### `right` {#right}

类型：`Record<string, any> | undefined`。必填。要并入的字典。

### `options` {#options}

类型：[`MergeDictsOptions`](https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions)。可选。指定合并时哪些字段应保留原值。

## 返回值 {#returns}

`Record<string, any> | undefined`。两边都未提供字典时返回 `undefined`。

## 错误 {#throws}

同一字段两侧的值类型不一致，或一侧是数组而另一侧不是数组时，抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L470)
