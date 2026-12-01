---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RouterRunnable/constructor
descriptionZh: "按字符串键为 Runnable 设置路由。"
status: translated
qualifiedName: "@langchain/core/runnables/RouterRunnable/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/router.ts#L53
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RouterRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterRunnable) 的构造函数。自 v1.4 起提供。

按字符串键为 Runnable 设置路由。

## 签名 {#signature}

```typescript
new <
  RunInput extends RouterInput,
  RunnableInput,
  RunOutput,
>(fields: {
  runnables: Record<string, Runnable<RunnableInput, RunOutput>>;
}) => RouterRunnable<RunInput, RunnableInput, RunOutput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。必填。配置要按键调用的 Runnable。

- `runnables`：由字符串键和 Runnable 组成的映射。调用时根据输入的 `key` 选中一项，再把输入的 `input` 字段传给该项。
- 外层输入必须符合 [`RouterInput`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterInput)；`RunnableInput` 则表示各路由接收的实际输入类型。

## 返回值 {#returns}

`RouterRunnable<RunInput, RunnableInput, RunOutput>`。新建的 [`RouterRunnable`](https://reference.langchain.com/javascript/langchain-core/runnables/RouterRunnable) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/router.ts#L53)
