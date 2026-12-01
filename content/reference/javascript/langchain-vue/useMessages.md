---
title: useMessages
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useMessages
descriptionZh: 订阅指定作用域的 messages 消息流。
status: translated
qualifiedName: @langchain/vue/useMessages
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L149
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useMessages

> `@langchain/vue` 函数

订阅指定作用域的 `messages` 消息流。

订阅规则：

- 未传入 `target` 时，返回始终可用的根投影 `stream.messages`，不会打开额外订阅。
- 针对非根命名空间时，挂载会为该命名空间开启一个按引用计数的 `messages` 订阅。调用作用域销毁时会自动释放订阅。最后一个使用方离开后，注册表关闭底层服务器订阅。

返回的消息始终是 `@langchain/core/messages` 中 `BaseMessage` 类的实例。

## 签名 {#signature}

```javascript
useMessages(stream: AnyStream, target?: MaybeRefOrGetter<SelectorTarget>): Readonly<ShallowRef<BaseMessage[]>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `MaybeRefOrGetter<SelectorTarget>` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<BaseMessage[]>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L149)
