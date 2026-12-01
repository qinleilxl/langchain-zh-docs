---
title: _invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableEach/_invoke
descriptionZh: 使用指定输入和配置批量执行底层 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableEach/_invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1659
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _invoke

> `RunnableEach` 的方法。自 v1.4 起提供。

使用指定输入和配置批量执行底层 Runnable。

这个辅助方法为每个输入运行底层 Runnable。调用时把输入数组转交给 `bound.batch()`，并在有运行管理器时附加子回调。

## 签名 {#signature}

```typescript
_invoke(inputs: RunInputItem[], config?: Partial<CallOptions>, runManager?: CallbackManagerForChainRun): Promise<RunOutputItem[]>
```

## 参数 {#parameters}

### `inputs` {#inputs}

类型：`RunInputItem[]`。必填。待处理的输入数组。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。本次运行的配置。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

## 返回值 {#returns}

`Promise<RunOutputItem[]>`。解析为每个输入对应的输出组成的数组。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1659)
