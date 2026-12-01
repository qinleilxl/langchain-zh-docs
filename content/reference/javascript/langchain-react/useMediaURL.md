---
title: "useMediaURL"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useMediaURL"
descriptionZh: "将媒体句柄异步解析为可直接用于 DOM 元素的对象 URL。"
status: "translated"
qualifiedName: "@langchain/react/useMediaURL"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-media-url.ts#L29"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useMediaURL

> `@langchain/react`

将惰性解析的 `MediaBase.objectURL` Promise 转为字符串，可直接用作 `<audio src>`、`<img src>`、`<video src>` 或 `<a href download>` 的 URL。URL 可用前返回 `undefined`。

生命周期如下：

- 挂载以及每次 `media` 变化后，Hook 会等待 `media.objectURL` 完成，然后把得到的字符串写入状态。
- 卸载或改用其他媒体时，Hook 调用 `media.revoke()` 释放当前对象 URL。下一个访问 `media.objectURL` 的使用者会从同一个 `Blob` 创建新的 URL，后续渲染仍可正常显示。
- 如果底层媒体句柄在组装完成前出错，Promise 会拒绝，`useMediaURL` 仍返回 `undefined`。检查 `media.error` 可读到具体错误。

结合 `useAudio`、`useImages`、`useVideo` 或 `useFiles`，可将 SDK 媒体句柄交给 React DOM，无需自己管理 `URL.createObjectURL`。

## 签名 {#signature}

```javascript
useMediaURL(media: MediaBase | undefined): string | undefined
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="media"></span>`media` | `MediaBase \| undefined` | 是 | 要解析对象 URL 的媒体句柄；可传入 `undefined`。 |

## 返回值 {#returns}

`string | undefined`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-media-url.ts#L29)。
