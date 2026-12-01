---
title: _addVersion
kind: method
source: https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool/_addVersion
descriptionZh: "向流事件数据添加指定的版本信息。"
status: translated
qualifiedName: "@langchain/core/tools/DynamicStructuredTool/_addVersion"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/base.ts#L275
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
protected _addVersion(pkg: string, version: string);
```

此条目属于 [`DynamicStructuredTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicStructuredTool)。

向流事件数据添加指定的版本信息。

此成员继承自 [`BaseLangChain`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLangChain)。

## 参数 {#parameters}

### `pkg` {#pkg}

类型：`string`。

需要记录版本的包名。

### `version` {#version}

类型：`string`。

要记录的版本。

