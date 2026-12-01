---
title: constructor
kind: constructor
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough/constructor
descriptionZh: "创建原样返回输入的 Runnable，可同时执行辅助函数。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnablePassthrough/constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L58
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# constructor

> [`@langchain/core`](https://reference.langchain.com/javascript/langchain-core) 的 `runnables` 模块中 [`RunnablePassthrough`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough) 的构造函数。自 v1.4 起提供。

创建原样返回输入的 Runnable，可同时执行辅助函数。

## 签名 {#signature}

```typescript
new <RunInput = any>(fields?: { func?: RunnablePassthroughFunc<RunInput> }) => RunnablePassthrough<RunInput>
```

## 参数 {#parameters}

### `fields` {#fields}

类型见上面的签名。可选。可以省略整个对象，也可以传入带有 `func` 的对象。

- `func`（可选）：接收输入和运行配置的辅助函数。单次调用会等待它执行完毕，仍原样返回输入，不使用该函数的返回值。

## 返回值 {#returns}

`RunnablePassthrough<RunInput>`。新建的 [`RunnablePassthrough`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnablePassthrough) 实例。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/passthrough.ts#L58)
