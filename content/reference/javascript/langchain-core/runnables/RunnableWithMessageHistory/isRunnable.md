---
title: isRunnable
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/isRunnable
descriptionZh: 通过 Runnable 标记判断一个值是否具有 Runnable 接口。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/isRunnable"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1196
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isRunnable

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

通过 Runnable 标记判断一个值是否具有 Runnable 接口。

这是静态类型守卫。检测依赖对象的 `lc_runnable` 标记，不要求对象是当前包版本中的 `Runnable` 类实例。

## 签名 {#signature}

```typescript
static isRunnable(thing: any): thing is Runnable
```

## 参数 {#parameters}

### `thing` {#thing}

类型：`any`。必填。要检测的值。

## 返回值 {#returns}

`thing is Runnable`。在类型检查中把通过检测的值缩窄为 `Runnable`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1196)
