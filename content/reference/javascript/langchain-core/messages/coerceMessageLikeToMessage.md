---
title: coerceMessageLikeToMessage
kind: function
source: https://reference.langchain.com/javascript/langchain-core/messages/coerceMessageLikeToMessage
descriptionZh: 将简写或序列化形式的消息转换为 BaseMessage 实例。
status: translated
qualifiedName: "@langchain/core/messages/coerceMessageLikeToMessage"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L300
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# coerceMessageLikeToMessage

> `@langchain/core/messages` 函数。自 v1.4 起提供。

将多种形式的消息输入转换成对应的 `BaseMessage` 子类实例。如果输入已是消息实例，则原样返回。如果输入是字符串，则构造 `HumanMessage`。

## 签名 {#signature}

```typescript
coerceMessageLikeToMessage(messageLike: BaseMessageLike): BaseMessage
```

## 参数 {#parameters}

### `messageLike` {#messageLike}

类型：[`BaseMessageLike`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessageLike)。必填。除消息实例和字符串外，还可传入 `[类型, 内容]` 元组、带 `role` 或兼容性字段 `type` 的对象，以及受支持的序列化构造器对象。常见示例：

- `"human"` 或 `"user"` 转成 `HumanMessage`；`"ai"` 或 `"assistant"` 转成 `AIMessage`。
- `"system"` 转成 `SystemMessage`。`"developer"` 也转成 `SystemMessage`，并在 `additional_kwargs.__openai_role__` 中保留原角色。
- `"tool"` 需要 `tool_call_id`；`"remove"` 需要字符串类型的 `id`。

## 返回值 {#returns}

[`BaseMessage`](https://reference.langchain.com/javascript/langchain-core/messages/BaseMessage)。原消息实例，或按输入内容构造的新消息。

## 错误 {#throws}

如果无法根据类型和字段构造消息，会抛出带有 `MESSAGE_COERCION_FAILURE` 错误代码的异常。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/messages/utils.ts#L300)
