---
title: parseMimeType
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/parseMimeType
descriptionZh: 将 MIME 类型字符串拆成主类型、子类型和参数。
status: translated
qualifiedName: "@langchain/core/messages/parseMimeType"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L270
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# parseMimeType

先读取分号前的 `type/subtype`，再将其后的各段按 `key=value` 解析为参数。分隔符两侧的空白会被去掉。此工具不实现 MIME 引号值的完整解析规则。

> **弃用说明：** 此函数已弃用。新代码请使用 [`ContentBlock/Multimodal/Data`](https://reference.langchain.com/javascript/langchain-core/messages/ContentBlock/Multimodal/Data) 表示多模态数据，避免依赖旧版数据内容块格式。

## 签名 {#signature}

```typescript
export function parseMimeType(mime_type: string): {
  type: string;
  subtype: string;
  parameters: Record<string, string>;
};
```

## 参数 {#parameters}

### `mime_type` {#mime_type}

类型：`string`。必填。要解析的 MIME 类型字符串。

## 返回值 {#returns}

返回包含 `type`、`subtype` 和 `parameters` 的对象。

## 错误 {#throws}

若主类型或子类型为空，或者不符合 `type/subtype` 或 `key=value` 形式，抛出错误。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/content/data.ts#L270)
