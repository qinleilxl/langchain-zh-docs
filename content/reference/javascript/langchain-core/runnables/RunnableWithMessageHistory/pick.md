---
title: pick
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/pick
descriptionZh: 从当前 Runnable 的对象输出中选取指定字段。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/pick"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L629
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# pick

> `RunnableWithMessageHistory` 继承的 [`Runnable.pick`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable/pick) 方法。自 v1.4 起提供。

从当前 Runnable 的对象输出中选取指定字段。

传入一个键时直接返回该键对应的值；传入多个键时返回只包含相应字段的对象。未定义的字段不加入结果；没有任何字段可保留时返回 `undefined`。

## 签名 {#signature}

```typescript
pick(keys: string | string[]): Runnable
```

## 参数 {#parameters}

### `keys` {#keys}

类型：`string | string[]`。要选取的一个键或一组键。必填。

## 返回值 {#returns}

`Runnable`。返回在当前 Runnable 之后接入 [`RunnablePick`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePick) 的新序列。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L629)
