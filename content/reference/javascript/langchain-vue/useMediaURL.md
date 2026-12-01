---
title: useMediaURL
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useMediaURL
descriptionZh: 将惰性求值的 MediaBase.objectURL Promise 解析为响应式字符串，可用于 <audio src>、<img src>、<video src> 或 <a download href>。
status: translated
qualifiedName: @langchain/vue/useMediaURL
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-media-url.ts#L32
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useMediaURL

> `@langchain/vue` 函数

将惰性求值的 `MediaBase.objectURL` Promise 解析为响应式字符串，可用于 `<audio src>`、`<img src>`、`<video src>` 或 `<a download href>`。URL 尚未就绪时返回 `undefined`。

生命周期：

- 初始化或传入的 `media` 变化时，组合式函数等待 `media.objectURL` 解析，再把得到的字符串写入状态。
- 作用域销毁或 `media` 变化时，组合式函数调用 `media.revoke()` 释放 Blob URL。之后若有使用方再次访问 `media.objectURL`，同一个 `Blob` 会生成新的 URL，重新渲染不受影响。
- 如果底层句柄在取得 URL 前发生错误，URL 会保持为 `undefined`。可通过 `media.error` 查看失败原因。

`media` 可以传入原始句柄、`Ref<MediaBase | undefined>` 或 getter。媒体值变化时，组合式函数会自动绑定到最新值，调用处不必另设侦听器。

## 签名 {#signature}

```javascript
useMediaURL(media: MaybeRefOrGetter<MediaBase | undefined>): Readonly<Ref<string | undefined>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `media` | `MaybeRefOrGetter<MediaBase \| undefined>` | 是 |  |

## 返回值 {#returns}

`Readonly<Ref<string | undefined>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-media-url.ts#L32)
