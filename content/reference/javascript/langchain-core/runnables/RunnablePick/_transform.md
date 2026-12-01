---
title: _transform
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick/_transform
descriptionZh: 从流式输入的每个对象中选取指定字段。
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePick/_transform"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3430
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# _transform

> `RunnablePick` 的方法。自 v1.4 起提供。

从流式输入的每个对象中选取指定字段。

对每个输入块调用 `_pick()`；若返回 `undefined` 则跳过该块，否则产生筛选结果。

## 签名 {#signature}

```typescript
_transform(generator: AsyncGenerator<RunInput>): AsyncGenerator<RunOutput>
```

## 参数 {#parameters}

### `generator` {#generator}

类型：`AsyncGenerator<RunInput>`。必填。逐块提供输入的异步生成器。

## 返回值 {#returns}

`AsyncGenerator<RunOutput>`。逐块生成筛选后的输出。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L3430)
