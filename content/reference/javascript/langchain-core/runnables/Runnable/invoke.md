---
title: invoke
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/invoke
descriptionZh: 执行一次 Runnable 并返回结果。
status: translated
qualifiedName: "@langchain/core/runnables/Runnable/invoke"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L146
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# invoke

> `@langchain/core/runnables` 中的 `Runnable` 方法。自 v1.4 起提供。

执行一次 Runnable 并返回结果。

这是抽象方法，由各 Runnable 子类实现。可以提供本次运行专用的配置。

## 签名 {#signature}

```typescript
invoke(input: RunInput, options?: Partial<CallOptions>): Promise<RunOutput>
```

## 参数 {#parameters}

### `input` {#input}

类型：`RunInput`。传给 Runnable 的输入。必填。

### `options` {#options}

类型：`Partial<CallOptions>`。可选。传给本次运行的配置。

## 返回值 {#returns}

`Promise<RunOutput>`。解析为运行结果。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L146)
