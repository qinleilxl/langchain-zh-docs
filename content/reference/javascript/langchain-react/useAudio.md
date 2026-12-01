---
title: "useAudio"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useAudio"
descriptionZh: "按命名空间订阅音频内容，并读取实时媒体句柄。"
status: "translated"
qualifiedName: "@langchain/react/useAudio"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L321"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useAudio

> `@langchain/react`

订阅指定范围内的音频媒体流，返回 `AudioMedia` 句柄数组。目标命名空间中，每条至少包含一个 `AudioBlock` 的消息对应一个句柄。

首次收到匹配的 `content-block-start` 时，Hook 就会提供该句柄。可通过 `.partialBytes` 实时读取已接收的字节；`.blob`、`.objectURL` 和 `.transcript` 在 `message-finish` 时完成，可通过 `.error` 查看组装失败的原因。

配合 [`useMediaURL`](https://reference.langchain.com/javascript/langchain-react/useMediaURL)，可将句柄转成 `<audio src>` 使用的 URL。

## 签名 {#signature}

```javascript
useAudio(stream: AnyStream, target?: SelectorTarget): AudioMedia[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="stream"></span>`stream` | `AnyStream` | 是 | 用于订阅的流句柄。 |
| <span id="target"></span>`target` | `SelectorTarget` | 否 | 可选的子智能体、子图或自定义命名空间。省略时读取根流。 |

## 返回值 {#returns}

`AudioMedia[]`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L321)。
