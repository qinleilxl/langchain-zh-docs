---
title: "WidenUpdateMessages"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/WidenUpdateMessages"
descriptionZh: "将状态更新的消息字段拓宽为也接受单条或多条 `BaseMessage` 实例。"
status: "translated"
qualifiedName: "@langchain/react/WidenUpdateMessages"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/ui/types.ts#L681"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# WidenUpdateMessages

> `@langchain/react`

拓宽更新类型，使其 `messages` 字段也能接受 `@langchain/core` 的 `BaseMessage` 类实例，可以传单条消息或数组。

框架 SDK 将此类型应用到 `submit`，因此可以这样写：

```ts
stream.submit({ messages: new HumanMessage("hello") });
stream.submit({ messages: [new HumanMessage("hello")] });
```

## 签名 {#signature}

```javascript
WidenUpdateMessages: T extends Record<string, unknown> ? { [K in keyof T]: K extends "messages" ? T[K] | BaseMessage | BaseMessage[] : T[K] } : T
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
