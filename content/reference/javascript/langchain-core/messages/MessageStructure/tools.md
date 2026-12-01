---
title: tools
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure/tools
descriptionZh: "消息结构可使用的可选工具定义集合。"
status: translated
qualifiedName: "@langchain/core/messages/MessageStructure/tools"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L293
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# tools

> [`MessageStructure`](https://reference.langchain.com/javascript/langchain-core/messages/MessageStructure) 的属性。

消息结构可使用的可选工具定义集合。

每个工具定义可指定输入和输出类型，供相应的工具消息引用。此字段描述类型结构，不会运行工具。

## 签名 {#signature}

```typescript
readonly tools?: TTools;
```

## 相关文档 {#related-docs}

- [Anthropic 集成](https://docs.langchain.com/oss/javascript/integrations/tools/anthropic)
- [OpenAI 集成](https://docs.langchain.com/oss/javascript/integrations/tools/openai)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/message.ts#L293)
