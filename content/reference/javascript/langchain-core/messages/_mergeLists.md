---
title: _mergeLists
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/_mergeLists
descriptionZh: 按索引或 ID 合并内容块数组。
status: translated
qualifiedName: "@langchain/core/messages/_mergeLists"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L634
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _mergeLists

以左侧数组为起点，对右侧每个内容块寻找可合并的条目。两项都有 `index` 时，要求索引相同且类型兼容；若也都有 ID，则 ID 也必须相同。两项都没有 `index` 但都有 ID 时，按 ID 匹配。其余情况不合并。

找到匹配项时用 `_mergeDicts` 合并字段；未找到匹配项时追加右侧条目，但跳过 `text` 为空字符串的条目。

## 签名 {#signature}

```typescript
export function _mergeLists<Content extends ContentBlock>(
  left?: Content[],
  right?: Content[],
  options?: MergeDictsOptions
): Content[] | undefined;
```

## 参数 {#parameters}

### `left` {#left}

类型：`Content[]`。可选。作为合并起点的内容块数组。

### `right` {#right}

类型：`Content[]`。可选。要并入的内容块数组。

### `options` {#options}

类型：[`MergeDictsOptions`](https://reference.langchain.com/javascript/langchain-core/messages/MergeDictsOptions)。可选。指定合并时哪些字段应保留原值。

## 返回值 {#returns}

`Content[] | undefined`。只有一侧提供数组时返回该数组；两侧都未提供时返回 `undefined`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L634)
