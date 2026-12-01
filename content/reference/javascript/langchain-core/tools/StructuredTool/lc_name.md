---
title: lc_name
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool/lc_name
descriptionZh: "可序列化对象的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化时所用的模块名称。"
status: translated
qualifiedName: "@langchain/core/tools/StructuredTool/lc_name"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/load/serializable.ts#L114
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
static lc_name(): string;
```

此条目属于 [`StructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/StructuredTool)。

可序列化对象的名称。可以重写此方法来设置别名，或在代码压缩后保留序列化时所用的模块名称。

此方法为静态方法，供加载过程使用。

此成员继承自 [`Serializable`](https://reference.langchain.com/javascript/langchain-core/load/serializable/Serializable)。

## 返回值 {#returns}

返回序列化时使用的名称字符串。

