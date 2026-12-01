---
title: useImages
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useImages
descriptionZh: 订阅指定作用域的图像流。
status: translated
qualifiedName: @langchain/vue/useImages
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L414
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useImages

> `@langchain/vue` 函数

订阅指定作用域的图像流。配合 `useMediaURL`，可以为 `<img src>` 提供图像地址。

## 签名 {#signature}

```javascript
useImages(stream: AnyStream, target?: SelectorTarget): Readonly<ShallowRef<ImageMedia[]>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<ImageMedia[]>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L414)
