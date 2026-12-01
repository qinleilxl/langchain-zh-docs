---
title: useMessageMetadata
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useMessageMetadata
descriptionZh: 按消息 ID 读取已记录的元数据。
status: translated
qualifiedName: @langchain/vue/useMessageMetadata
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L483
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useMessageMetadata

> `@langchain/vue` 函数

按消息 ID 读取已记录的元数据。目前可读的是 `parentCheckpointId`，也就是首次发现该消息时所在的检查点。适用于分叉或编辑流程：

```ts
const meta = useMessageMetadata(stream, () => msg.id);
// meta.value?.parentCheckpointId
```

`messageId` 可以传入字符串、`Ref<string | undefined>` 或 getter。ID 变化时会重新求值。

## 签名 {#signature}

```javascript
useMessageMetadata(stream: AnyStream, messageId: MaybeRefOrGetter<string | undefined>): ComputedRef<MessageMetadata | undefined>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `messageId` | `MaybeRefOrGetter<string \| undefined>` | 是 |  |

## 返回值 {#returns}

`ComputedRef<MessageMetadata | undefined>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L483)
