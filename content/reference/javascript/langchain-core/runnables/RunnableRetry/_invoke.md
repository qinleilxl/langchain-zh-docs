---
title: _invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableRetry/_invoke
descriptionZh: 对单次调用执行重试。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableRetry/_invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1779
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _invoke

> `RunnableRetry` 的方法。自 v1.4 起提供。

对单次调用执行重试。

每次尝试前通过 `_patchConfigForRetry()` 调整配置。尝试失败时调用 `onFailedAttempt`，并在剩余次数允许时重试。固定版本启用了随机化的重试间隔。

## 签名 {#signature}

```typescript
_invoke(input: RunInput, config?: Partial<CallOptions>, runManager?: CallbackManagerForChainRun): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。要处理的输入。

### `config` {#config}

类型：`Partial<CallOptions>`。可选。本次运行的配置。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为首次成功尝试的输出；用尽尝试次数后拒绝。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1779)
