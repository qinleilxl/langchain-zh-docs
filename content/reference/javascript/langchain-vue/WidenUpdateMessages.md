---
title: WidenUpdateMessages
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/WidenUpdateMessages
descriptionZh: 扩宽更新类型的 messages 字段，让它也接收 @langchain/core 的单个 BaseMessage 实例或实例数组。
status: translated
qualifiedName: @langchain/vue/WidenUpdateMessages
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types.ts#L1000
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# WidenUpdateMessages

> `@langchain/vue` 类型别名

扩宽更新类型的 `messages` 字段，让它也接收 `@langchain/core` 的单个 `BaseMessage` 实例或实例数组。

框架 SDK 会对 `submit` 应用该类型，因此可直接提交以下消息对象。

```ts
stream.submit({ messages: new HumanMessage("hello") });
stream.submit({ messages: [new HumanMessage("hello")] });
```

## 签名 {#signature}

```javascript
WidenUpdateMessages: T extends Record<string, unknown> ? { [K in keyof T]: K extends "messages" ? T[K] | BaseMessage | BaseMessage[] : T[K] } : T
```

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types.ts#L1000)。
