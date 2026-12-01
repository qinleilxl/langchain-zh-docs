---
title: "useFiles"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useFiles"
descriptionZh: "按命名空间订阅文件内容，为下载界面提供文件句柄。"
status: "translated"
qualifiedName: "@langchain/react/useFiles"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L382"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useFiles

> `@langchain/react`

订阅指定范围内的文件媒体流。共同行为参见 [`useAudio`](https://reference.langchain.com/javascript/langchain-react/useAudio)；配合 [`useMediaURL`](https://reference.langchain.com/javascript/langchain-react/useMediaURL)，可获取 `<a download href>` 使用的 URL。

## 签名 {#signature}

```javascript
useFiles(stream: AnyStream, target?: SelectorTarget): FileMedia[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="stream"></span>`stream` | `AnyStream` | 是 | 用于订阅的流句柄。 |
| <span id="target"></span>`target` | `SelectorTarget` | 否 | 可选的子智能体、子图或自定义命名空间。省略时读取根流。 |

## 返回值 {#returns}

`FileMedia[]`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L382)。
