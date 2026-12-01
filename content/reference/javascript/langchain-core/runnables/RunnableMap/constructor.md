---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap/constructor
descriptionZh: "创建接收同一输入并并行运行各个命名步骤的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableMap/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2317
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) 的构造函数。自 v1.4 起提供。

创建接收同一输入并并行运行各个命名步骤的 Runnable。

## 签名 {#signature}

```typescript
new <
  RunInput = any,
  RunOutput extends Record<string, any> = Record<string, any>,
>(fields: { steps: RunnableMapLike<RunInput, RunOutput> }) => RunnableMap<RunInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。必须提供 `steps`。

- `steps`：以输出字段为键的步骤定义。各值可为 Runnable、函数或可转换为 Runnable 的映射；构造时会将它们转换为 Runnable。
- 调用时各步骤接收同一份输入，结果写入输出对象的同名字段。

## 返回值 {#returns}

`RunnableMap<RunInput, RunOutput>`。新建的 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap) 实例。

## 相关类型 {#related-types}

- [`Record`](https://www.typescriptlang.org/docs/handbook/utility-types.html#recordkeys-type)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2317)
