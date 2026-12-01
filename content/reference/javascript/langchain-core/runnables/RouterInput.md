---
title: RouterInput
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/runnables/RouterInput
descriptionZh: 指定 RouterRunnable 选择的路由及传给目标 Runnable 的值。
status: translated
qualifiedName: "@langchain/core/runnables/RouterInput"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/router.ts#L5
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# RouterInput

> `@langchain/core/runnables` 类型别名。自 v1.4 起提供。

指定 RouterRunnable 选择的路由及传给目标 Runnable 的值。

## 签名 {#signature}

```typescript
type RouterInput = {
  key: string;
  input: any;
};
```

## 属性 {#properties}

### `input` {#member-input-0}

类型：`any`。传给由 `key` 选择的 Runnable 的输入。

### `key` {#member-key-1}

类型：`string`。路由键。须对应于 router 的 `runnables` 映射中的键。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/router.ts#L5)
