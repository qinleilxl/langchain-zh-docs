---
title: type
kind: property
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/type
descriptionZh: "区分不同种类内容块的只读字段。"
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock/type"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L5
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# type

> [`ContentBlock`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock) 的属性。

区分不同种类内容块的只读字段。

通用内容块接口将此字段声明为字符串。具体内容块类型可将它收窄为固定值，例如 `"text"`。

## 签名 {#signature}

```typescript
readonly type: string;
```

## 相关文档 {#related-docs}

- [assistant-ui](https://docs.langchain.com/oss/javascript/langchain/frontend/integrations/assistant-ui)
- [身份验证](https://docs.langchain.com/oss/javascript/langchain/mcp/auth)
- [后端](https://docs.langchain.com/oss/javascript/deepagents/backends)
- [使用子智能体构建个人助理](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant)
- [构建按需加载技能的 SQL 助手](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/base.ts#L5)
