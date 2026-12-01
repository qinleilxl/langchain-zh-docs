---
title: useAudio
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useAudio
descriptionZh: 订阅指定作用域的音频流。
status: translated
qualifiedName: @langchain/vue/useAudio
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L394
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useAudio

> `@langchain/vue` 函数

订阅指定作用域的音频流。首次收到匹配的 `content-block-start` 事件时，就会产出对应的音频句柄。可通过 `.partialBytes` 实时读取已收到的数据；收到 `message-finish` 后，`.blob`、`.objectURL` 和 `.transcript` 敲定结果。错误通过 `.error` 提供。

## 签名 {#signature}

```javascript
useAudio(stream: AnyStream, target?: SelectorTarget): Readonly<ShallowRef<AudioMedia[]>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<AudioMedia[]>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L394)
