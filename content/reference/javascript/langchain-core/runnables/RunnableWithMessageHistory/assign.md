---
title: assign
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/assign
descriptionZh: 向当前 Runnable 的对象输出添加新的字段。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/assign"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L637
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# assign

> `RunnableWithMessageHistory` 继承的 [`Runnable.assign`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/assign) 方法。自 v1.4 起提供。

向当前 Runnable 的对象输出添加新的字段。

为映射中的各字段运行对应的计算步骤。计算结果合并进原输出中，并覆盖同名的原字段。

## 签名 {#signature}

```typescript
assign(mapping: RunnableMapLike<Record<string, unknown>, Record<string, unknown>>): Runnable
```

## 参数 {#parameters}

### `mapping` {#mapping}

类型：`RunnableMapLike<Record<string, unknown>, Record<string, unknown>>`。输出字段与用于计算其值的 Runnable 或可转换值。必填。

## 返回值 {#returns}

`Runnable`。返回在当前 Runnable 之后接入 [`RunnableAssign`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableAssign) 的新序列。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L637)
