---
title: _getOptionsList
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/_getOptionsList
descriptionZh: 把批处理配置转换为与输入逐项对应的配置列表。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/_getOptionsList"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L208
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _getOptionsList

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

把批处理配置转换为与输入逐项对应的配置列表。

如果传入配置数组，数组长度必须与 `length` 相同，否则抛出异常；每项分别规范化。若传入单个配置对象，则为各输入分别生成配置。一个共享配置对象有 `runId` 且需要生成多项配置时，只有第一项保留该 ID，并记录一条警告。

## 签名 {#signature}

```typescript
protected _getOptionsList<O extends RunnableConfig & { runType?: string }>(
  options: Partial<O> | Partial<O>[],
  length = 0
): Partial<O>[]
```

## 参数 {#parameters}

### `options` {#options}

类型：`Partial<O> | Partial<O>[]`。必填。一份共享配置，或为每项输入分别提供的配置数组。

### `length` {#length}

类型：`number`。可选。预期的配置项数，默认为 `0`。

## 返回值 {#returns}

`Partial<O>[]`。依输入顺序排列的配置数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L208)
