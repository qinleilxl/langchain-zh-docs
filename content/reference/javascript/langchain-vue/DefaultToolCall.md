---
title: DefaultToolCall
kind: alias
source: https://reference.langchain.com/javascript/langchain-vue/DefaultToolCall
descriptionZh: 未提供具体工具定义时使用的默认工具调用类型。
status: translated
qualifiedName: @langchain/vue/DefaultToolCall
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L32
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# DefaultToolCall

> `@langchain/vue` 类型别名

未提供具体工具定义时使用的默认工具调用类型。

## 签名 {#signature}

```javascript
DefaultToolCall
```

## 属性 {#properties}

### `args` {#member-args-0}

`args: { [x: string]: any }`

未按具体工具模式收窄的参数对象。

### `id` {#member-id-1}

`id?: string | undefined`

工具调用 ID，可以省略。

### `name` {#member-name-2}

`name: string`

工具名称。

### `type` {#member-type-3}

`type?: "tool_call" | undefined`

可选的工具调用类型标记。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L32)。
