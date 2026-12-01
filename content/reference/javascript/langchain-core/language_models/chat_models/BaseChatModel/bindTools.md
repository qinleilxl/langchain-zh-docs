---
title: bindTools
kind: method
source: https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel/bindTools
descriptionZh: "将工具类对象绑定到此聊天模型。"
status: translated
qualifiedName: "@langchain/core/language_models/chat_models/BaseChatModel/bindTools"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/chat_models.ts#L276
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

# bindTools

> `@langchain/core/language_models/chat_models` 中 [`BaseChatModel`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BaseChatModel) 的方法。自 v1.4 起提供。

将工具类对象绑定到此聊天模型。

## 签名 {#signature}

```typescript
bindTools(
  tools: BindToolsInput[],
  kwargs: Partial<CallOptions>
): Runnable<BaseLanguageModelInput, OutputMessageType, CallOptions>
```

相关类型：[`BindToolsInput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BindToolsInput)、[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)、[`Runnable`](https://reference.langchain.com/javascript/langchain-core/runnables/Runnable)、[`BaseLanguageModelInput`](https://reference.langchain.com/javascript/langchain-core/language_models/base/BaseLanguageModelInput)。

## 参数 {#parameters}

### `tools` {#tools}

类型：`BindToolsInput[]`。必填。要绑定到此聊天模型的工具定义列表。可以是结构化工具、采用 OpenAI 格式的工具，或符合提供商专用工具模式的对象。

相关类型：[`BindToolsInput`](https://reference.langchain.com/javascript/langchain-core/language_models/chat_models/BindToolsInput)。

### `kwargs` {#kwargs}

类型：`Partial<CallOptions>`。可选。要一并绑定的其他参数。

相关类型：[`Partial`](https://www.typescriptlang.org/docs/handbook/utility-types.html#partialtype)。

## 返回值 {#returns}

`Runnable<BaseLanguageModelInput, OutputMessageType, CallOptions>`。

固定版本的源码用 `?` 标记可选参数 `kwargs`；上面的签名保留官方页面的显示形式。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/language_models/chat_models.ts#L276)
