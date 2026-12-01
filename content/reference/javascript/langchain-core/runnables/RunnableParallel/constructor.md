---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel/constructor
descriptionZh: "创建并行执行命名步骤并返回结果对象的 Runnable。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableParallel/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2317
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnableParallel`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel) 的构造函数。自 v1.4 起提供。

创建并行执行命名步骤并返回结果对象的 Runnable。

## 签名 {#signature}

```typescript
new <RunInput>(fields: { steps: RunnableMapLike<RunInput, Record<string, any>> }) => RunnableParallel<RunInput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。必须提供 `steps`。

- `steps`：以输出字段为键的映射。各值可为 Runnable、函数或可转换为 Runnable 的映射。
- 构造函数继承自 [`RunnableMap`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableMap)。这个子类保留输入类型，输出类型沿用基类默认的 `Record<string, any>`。

## 返回值 {#returns}

`RunnableParallel<RunInput>`。新建的 [`RunnableParallel`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableParallel) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2317)
