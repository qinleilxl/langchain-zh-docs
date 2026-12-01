---
title: "lc_secrets"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_secrets
descriptionZh: "指定哪些字段的值要替换成密钥引用。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_secrets"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L133
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_secrets

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的只读属性。自 v1.4 起提供。

指定哪些字段的值要替换成密钥引用。

映射的键是构造参数中密钥值的路径，例如 `foo.bar.baz`，值是反序列化时使用的密钥 ID。序列化时，以密钥引用替代原值。默认返回 `undefined`。

## 签名 {#signature}

```typescript
get lc_secrets(): { [key: string]: string } | undefined
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L133)
