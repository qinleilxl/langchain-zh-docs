---
title: transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/transform
descriptionZh: 读取异步输入生成器并按实现转换为异步输出生成器。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface/transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L57
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# transform

> `@langchain/core/runnables` 方法。自 v1.4 起提供。

读取异步输入生成器并按实现转换为异步输出生成器。

用于接受上游组件逐步产生的输入，输出由当前 Runnable 负责生成。

## 签名 {#signature}

```typescript
transform(
  generator: AsyncGenerator<RunInput>,
  options: Partial<CallOptions>
): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。提供输入的异步生成器。必填。

### `options` {#options}

类型：`Partial<CallOptions>`。本次转换的调用配置。必填。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐步产生输出的异步生成器。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L57)
