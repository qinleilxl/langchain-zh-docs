---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick/constructor
descriptionZh: "创建从输入对象中选取指定字段的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePick/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3401
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnablePick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick) 的构造函数。自 v1.4 起提供。

创建从输入对象中选取指定字段的 Runnable。

## 签名 {#signature}

```typescript
new <
  RunInput extends Record<string, any> = Record<string, any>,
  RunOutput extends Record<string, any> | any = Record<string, any> | any,
  CallOptions extends RunnableConfig = RunnableConfig,
>(fields: string | string[] | RunnablePickFields) => RunnablePick<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`string | string[] | RunnablePickFields`。必填。可以传入一个键、一组键，或包含 `keys` 字段的对象。

- `keys`：传入字符串时直接返回该字段的值；传入字符串数组时返回以这些键组织的对象，跳过值为 `undefined` 的字段；如果没有选到可用字段，则返回 `undefined`。

## 返回值 {#returns}

`RunnablePick<RunInput, RunOutput, CallOptions>`。新建的 [`RunnablePick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3401)
