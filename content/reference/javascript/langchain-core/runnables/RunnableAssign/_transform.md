---
title: _transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign/_transform
descriptionZh: 对流式输入执行字段赋值并输出结果。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableAssign/_transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3288
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transform

> `RunnableAssign` 的方法。自 v1.4 起提供。

对流式输入执行字段赋值并输出结果。

将输入流复制为两份，一份传给 `mapper`，另一份保留原有输入。先输出没有被 `mapper` 覆盖的字段，再输出映射步骤产生的字段。收到非对象或数组输入时抛出异常。

## 签名 {#signature}

```typescript
_transform(generator: AsyncGenerator<RunInput>, runManager?: CallbackManagerForChainRun, options?: Partial<RunnableConfig<Record<string, any>>>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块提供输入的异步生成器。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

### `options` {#options}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。应用于本次流式转换的配置。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐块生成原字段和新增字段。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3288)
