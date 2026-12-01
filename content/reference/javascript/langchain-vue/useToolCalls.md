---
title: useToolCalls
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useToolCalls
descriptionZh: 订阅指定作用域的 tools（工具调用）流。
status: translated
qualifiedName: @langchain/vue/useToolCalls
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L172
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useToolCalls

> `@langchain/vue` 函数

订阅指定作用域的 `tools`（工具调用）流。目标选择和生命周期与 `useMessages` 一致；在根作用域下直接返回 `stream.toolCalls`。

## 签名 {#signature}

```javascript
useToolCalls(stream: AnyStream, target?: MaybeRefOrGetter<SelectorTarget>): Readonly<ShallowRef<AssembledToolCall[]>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `MaybeRefOrGetter<SelectorTarget>` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<AssembledToolCall[]>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L172)
