---
title: getName
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableWithFallbacks/getName
descriptionZh: 获取 Runnable 的名称，可选地附加后缀。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableWithFallbacks/getName"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L139
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getName

> `RunnableWithFallbacks` 的方法。自 v1.4 起提供。

获取 Runnable 的名称，可选地附加后缀。

先读取实例上显式设置的 `name`。如果未设置，则使用类的静态 `lc_name()`，最后回退到构造器的名称。

## 签名 {#signature}

```typescript
getName(suffix?: string): string
```

## 参数 {#parameters}

### `suffix` {#suffix}

类型：`string`。可选。要追加在名称末尾的后缀；省略时不添加后缀。

## 返回值 {#returns}

`string`。所选名称和可选后缀拼接后的字符串。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/base.ts#L139)
