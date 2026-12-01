---
title: BaseMessageLike
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageLike
descriptionZh: 汇集 LangChain 消息 API 接受的多种消息输入形式。
status: translated
qualifiedName: "@langchain/core/messages/BaseMessageLike"
version: 1.4.1
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L747
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# BaseMessageLike

> `@langchain/core/messages` 类型别名。自 v1.4 起提供。

汇集 LangChain 消息 API 接受的多种消息输入形式。

可传入现有的 [`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)、带 `role` 和 `content` 的 [`MessageFieldWithRole`](https://reference.langchain.com/javascript/langchain-core/messages/MessageFieldWithRole)、`[类型, 内容]` 元组、普通字符串或序列化后的消息对象。[`coerceMessageLikeToMessage`](https://reference.langchain.com/javascript/langchain-core/messages/coerceMessageLikeToMessage) 会将普通字符串解释为用户消息。

删除标记使用 `{ type: "remove", id: "…" }`，在运行时会转换成 `RemoveMessage`。除删除标记外，用 `type` 标注角色的旧式字段对象已弃用，建议使用 `role`。类型允许的字符串比内置转换函数实际支持的角色更宽。

## 签名 {#signature}

```typescript
export type BaseMessageLike =
  | BaseMessage
  | MessageFieldWithRole
  | [MessageType, MessageContent]
  | string
  | { type: "remove"; id: string }
  | ({
      type: MessageType | "user" | "assistant" | "placeholder";
    } & BaseMessageFields &
      Record<string, unknown>)
  | SerializedConstructor;
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/base.ts#L747)
