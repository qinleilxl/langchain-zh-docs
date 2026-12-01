---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign/constructor
descriptionZh: "创建计算新字段并将其合并到输入对象的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableAssign/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3266
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableAssign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign) 的构造函数。自 v1.4 起提供。

创建计算新字段并将其合并到输入对象的 Runnable。

## 签名 {#signature}

```typescript
new <
  RunInput extends Record<string, any> = Record<string, any>,
  RunOutput extends Record<string, any> = Record<string, any>,
  CallOptions extends RunnableConfig = RunnableConfig,
>(fields: RunnableMap<RunInput> | RunnableAssignFields<RunInput>) => RunnableAssign<RunInput, RunOutput, CallOptions>
```

## 参数 {#parameters}

### `fields` {#fields}

类型：`RunnableMap<RunInput> | RunnableAssignFields<RunInput>`。必填。可以直接传入 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap)，也可以传入含 `mapper` 字段的对象。

- `mapper`：接收完整输入对象并计算新的键值对。运行时计算结果会合并到输入中；如果键相同，以计算结果为准。

## 返回值 {#returns}

`RunnableAssign<RunInput, RunOutput, CallOptions>`。新建的 [`RunnableAssign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign) 实例。

## 相关类型 {#related-types}

- [`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)
- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3266)
