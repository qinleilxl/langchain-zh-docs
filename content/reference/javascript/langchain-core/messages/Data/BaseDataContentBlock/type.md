---
title: type
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock/type
descriptionZh: "旧版数据内容块的只读类型字段。"
status: translated
qualifiedName: "@langchain/core/messages/Data/BaseDataContentBlock/type"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L5
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# type

> [`Data.BaseDataContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/Data/BaseDataContentBlock) 的属性。

旧版数据内容块的只读类型字段。

这个字段继承自内容块基类。不同类型的旧版数据内容块会将它收窄为特定值，例如 `"file"` 或 `"image"`。

## 签名 {#signature}

```typescript
readonly type: string;
```

所属的旧版 `Data.BaseDataContentBlock` 已弃用。新代码请使用 [`ContentBlock.Multimodal.Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data)。

## 相关文档 {#related-docs}

- [assistant-ui](https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/assistant-ui)
- [身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth)
- [后端](https://docs.langchain.com/oss/javascript/deepagents/backends)
- [使用子智能体构建个人助理](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant)
- [构建按需加载技能的 SQL 助手](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L5)
