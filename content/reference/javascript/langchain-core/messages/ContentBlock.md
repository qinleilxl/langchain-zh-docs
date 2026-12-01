---
title: ContentBlock
kind: interface
source: https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock
descriptionZh: 定义 LangChain 消息内容块所共享的基础接口。
status: translated
qualifiedName: "@langchain/core/messages/ContentBlock"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L13
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ContentBlock

> `@langchain/core/messages` 接口。自 v1.4 起提供。

定义 LangChain 消息内容块所共享的基础接口。

在通用接口中，`type` 用来区分不同块，`id` 则标识特定实例。接口允许附加任意字符串键，值为 `unknown`。若要按标准文本、推理、工具调用或多模态块处理内容，可使用 [`ContentBlock.Standard`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Standard)。

## 签名 {#signature}

```typescript
export interface ContentBlock extends BaseContentBlock {}
```

## 属性 {#properties}

### `id` {#member-id-0}

类型：`string`。可选。内容块标识符，可由提供商指定，也可由 LangChain 在创建时生成。

### `type` {#member-type-1}

类型：`string`。必填，只读。字符串标记，用于区分不同内容块。

## 相关指南 {#related-docs}

- [消息](https://docs.langchain.com/oss/javascript/langchain/messages)
- [LangChain v1 迁移指南](https://docs.langchain.com/oss/javascript/migrate/langchain-v1)

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/index.ts#L13)
