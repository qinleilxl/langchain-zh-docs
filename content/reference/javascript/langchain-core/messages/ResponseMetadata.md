---
title: ResponseMetadata
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/ResponseMetadata
descriptionZh: 保存模型响应的元数据，并允许提供商添加自定义字段。
status: translated
qualifiedName: "@langchain/core/messages/ResponseMetadata"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L4
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# ResponseMetadata

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

保存模型响应的元数据，并允许提供商添加自定义字段。

这些属性通常出现在 [`Message`](https://reference.langchain.com/javascript/langchain-core/messages/Message) 的 `response_metadata` 中。除下列标准字段外，类型还允许任意字符串键，值类型为 `unknown`。

## 签名 {#signature}

```typescript
export type ResponseMetadata = {
  model_provider?: string;
  model_name?: string;
  output_version?: MessageOutputVersion;
  [key: string]: unknown;
};
```

## 属性 {#properties}

### `model_name` {#member-model_name-0}

类型：`string`。可选。产生响应的模型名称。

### `model_provider` {#member-model_provider-1}

类型：`string`。可选。模型提供商的标识。

### `output_version` {#member-output_version-2}

类型：`MessageOutputVersion`。可选。消息内容的输出格式版本，参见 [`MessageOutputVersion`](https://reference.langchain.com/javascript/langchain-core/messages/MessageOutputVersion)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/metadata.ts#L4)
