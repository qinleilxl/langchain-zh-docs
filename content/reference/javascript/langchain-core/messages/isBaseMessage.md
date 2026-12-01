---
title: isBaseMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/isBaseMessage
descriptionZh: 检查输入是否具有基础消息的类型查询方法。
status: translated
qualifiedName: "@langchain/core/messages/isBaseMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L770
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# isBaseMessage

这个旧版类型守卫只检查输入的 `_getType` 是否为函数，不验证对象的原型、消息类型或内容。

> **弃用说明：** 此函数已弃用。请改用 [`BaseMessage.isInstance()`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage#member-isInstance-6)。

## 签名 {#signature}

```typescript
export function isBaseMessage(
  messageLike?: unknown
): messageLike is BaseMessage;
```

## 参数 {#parameters}

### `messageLike` {#messageLike}

类型：`unknown`。可选。要检查的值。

## 返回值 {#returns}

`messageLike is BaseMessage`。存在可调用的 `_getType` 时返回 `true`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L770)
