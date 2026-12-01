---
title: getName
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithMessageHistory/getName
descriptionZh: 获取 Runnable 的名称，可选地附加后缀。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithMessageHistory/getName"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1346
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getName

> `RunnableWithMessageHistory` 的方法。自 v1.4 起提供。

获取 Runnable 的名称，可选地附加后缀。

调用底层 `bound` 的 `getName()` 获取名称，同时转发可选的名称后缀。

## 签名 {#signature}

```typescript
getName(suffix?: string): string
```

## 参数 {#parameters}

### `suffix` {#suffix}

类型：`string`。可选。要追加在名称末尾的后缀；省略时不添加后缀。

## 返回值 {#returns}

`string`。所选名称和可选后缀拼接后的字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L1346)
