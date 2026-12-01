---
title: ResponseFormat
kind: alias
source: https://reference.langchain.com/javascript/langchain/browser/ResponseFormat
descriptionZh: "表示结构化输出策略，可以是工具策略，也可以是提供商原生策略。"
status: translated
qualifiedName: "langchain/browser/ResponseFormat"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L291
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

表示结构化输出策略，可以是工具策略，也可以是提供商原生策略。

## 签名 {#signature}

```typescript
export type ResponseFormat = ToolStrategy<any> | ProviderStrategy<any>;
```

结构化输出策略的联合类型。使用工具调用时，策略为 `ToolStrategy`；使用提供商原生的结构化输出功能时，策略为 `ProviderStrategy`。

## 相关类型 {#related-types}

相关类型：[`ToolStrategy`](https://reference.langchain.com/javascript/langchain/index/ToolStrategy)、[`ProviderStrategy`](https://reference.langchain.com/javascript/langchain/index/ProviderStrategy)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/responses.ts#L291)
