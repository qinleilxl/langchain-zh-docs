---
title: "useVideo"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useVideo"
descriptionZh: "按命名空间订阅视频内容，为视频元素提供媒体句柄。"
status: "translated"
qualifiedName: "@langchain/react/useVideo"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L361"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useVideo

> `@langchain/react`

订阅指定范围内的视频媒体流。共同行为参见 [`useAudio`](https://reference.langchain.com/javascript/langchain-react/useAudio)；配合 [`useMediaURL`](https://reference.langchain.com/javascript/langchain-react/useMediaURL)，可获取 `<video src>` 使用的 URL。

## 签名 {#signature}

```javascript
useVideo(stream: AnyStream, target?: SelectorTarget): VideoMedia[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="stream"></span>`stream` | `AnyStream` | 是 | 用于订阅的流句柄。 |
| <span id="target"></span>`target` | `SelectorTarget` | 否 | 可选的子智能体、子图或自定义命名空间。省略时读取根流。 |

## 返回值 {#returns}

`VideoMedia[]`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L361)。
