---
title: "lc_aliases"
kind: property
source: https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding/lc_aliases
descriptionZh: "设置构造参数在序列化结果中的别名。"
status: translated
qualifiedName: "@langchain/core/runnables/RunnableBinding/lc_aliases"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L153
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# lc_aliases

> `@langchain/core/runnables` 中 [`RunnableBinding`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableBinding) 的只读属性。自 v1.4 起提供。

设置构造参数在序列化结果中的别名。

映射的键是构造参数对应的属性名，值是该字段在序列化结果中使用的别名。例如，可用它使 JavaScript 和 Python 的序列化参数名保持一致。默认返回 `undefined`。

## 签名 {#signature}

```typescript
get lc_aliases(): { [key: string]: string } | undefined
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L153)
