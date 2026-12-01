---
title: _patchConfigForRetry
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry/_patchConfigForRetry
descriptionZh: 为一次重试尝试准备运行配置。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetry/_patchConfigForRetry"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1770
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _patchConfigForRetry

> `RunnableRetry` 的方法。自 v1.4 起提供。

为一次重试尝试准备运行配置。

从运行管理器取得子回调，并把它写入本次尝试的配置。尝试编号大于 `1` 时，会为子回调加上 `retry:attempt:<次数>` 标签；初次尝试不加此标签。

## 签名 {#signature}

```typescript
_patchConfigForRetry(attempt: number, config?: Partial<CallOptions>, runManager?: CallbackManagerForChainRun): Partial<CallOptions>
```

## 参数 {#parameters}

### `attempt` {#attempt}

类型：`number`。必填。尝试的序号，从 `1` 开始。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。用于生成本次尝试配置的原配置。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

## 返回值 {#returns}

`Partial<CallOptions>`。返回应用重试信息后的配置。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1770)
