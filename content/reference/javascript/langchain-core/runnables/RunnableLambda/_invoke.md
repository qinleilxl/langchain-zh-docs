---
title: _invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableLambda/_invoke
descriptionZh: 执行封装的函数，并把结果归并为一次调用的输出。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableLambda/_invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2669
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _invoke

> `RunnableLambda` 的方法。自 v1.4 起提供。

执行封装的函数，并把结果归并为一次调用的输出。

将函数放在本次调用的配置上下文中运行。若返回另一个 Runnable，且未达到递归上限，则继续用同一输入调用它。若返回迭代器，则依次读取输出并尽可能合并分块；对无法合并的分块，使用较新的块。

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

`Promise<RunOutput>`。解析为函数或递归调用得到的最终输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L2669)
