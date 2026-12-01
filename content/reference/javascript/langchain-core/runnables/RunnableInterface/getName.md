---
title: getName
kind: method
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableInterface/getName
descriptionZh: 获取此 Runnable 的名称，可附加后缀。
status: translated
qualifiedName: "@langchain/core/runnables/RunnableInterface/getName"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L62
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# getName

> `@langchain/core/runnables` 方法。自 v1.4 起提供。

获取此 Runnable 的名称，可附加后缀。

可用于显示名称或跟踪运行。省略后缀时返回原名称。

## 签名 {#signature}

```typescript
getName(suffix?: string): string
```

## 参数 {#parameters}

### `suffix` {#suffix}

类型：`string`。可选。要加到名称后的后缀。

## 返回值 {#returns}

`string`。返回名称。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/runnables/types.ts#L62)
