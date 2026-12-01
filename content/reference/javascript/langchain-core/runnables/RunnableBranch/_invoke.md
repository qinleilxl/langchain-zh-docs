---
title: _invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBranch/_invoke
descriptionZh: 按分支条件选择并执行一个 Runnable。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBranch/_invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L146
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _invoke

> `RunnableBranch` 的方法。自 v1.4 起提供。

按分支条件选择并执行一个 Runnable。

依次测试各分支的条件，并用同一个输入调用首个满足条件的分支。没有匹配分支时运行默认分支。固定版本还会在选中分支返回 JavaScript 假值时运行默认分支。

## 签名 {#signature}

```typescript
_invoke(input: RunInput, config?: Partial<RunnableConfig<Record<string, any>>>, runManager?: CallbackManagerForChainRun): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。必填。要处理的输入。

### `config` {#config}

类型：`Partial<RunnableConfig<Record<string, any>>>`。可选。本次运行的配置。

### `runManager` {#runManager}

类型：`CallbackManagerForChainRun`。可选。本次运行的回调管理器，可用于创建子回调。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为所选分支或默认分支的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/branch.ts#L146)
