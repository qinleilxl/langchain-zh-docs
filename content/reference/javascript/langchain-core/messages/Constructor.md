---
title: Constructor
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/Constructor
descriptionZh: 表示能通过 new 构造指定类型实例的构造函数。
status: translated
qualifiedName: "@langchain/core/messages/Constructor"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L170
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# Constructor

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

表示能通过 new 构造指定类型实例的构造函数。

类型参数 `T` 是构造结果，参数列表用 `unknown[]` 表示。此别名描述构造签名，不是普通调用签名。

## 签名 {#signature}

```typescript
export type Constructor<T> = new (...args: unknown[]) => T;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L170)
