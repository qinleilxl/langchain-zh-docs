---
title: useExtension
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/useExtension
descriptionZh: 订阅一个 custom:<name> 流扩展，读取转换器在目标命名空间发出的最新载荷。
status: translated
qualifiedName: @langchain/vue/useExtension
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L248
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# useExtension

> `@langchain/vue` 函数

订阅一个 `custom:<name>` 流扩展，读取转换器在目标命名空间发出的最新载荷。

此接口只返回最新值，并可跨连续运行保持接收，因此适合显示进度、分数或状态等当前信息。若需要完整事件历史，而不只是最新载荷，请改用 `useChannel`。

## 签名 {#signature}

```javascript
useExtension<T = unknown>(stream: AnyStream, name: string, target?: SelectorTarget): Readonly<ShallowRef<T | undefined>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `name` | `string` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`Readonly<ShallowRef<T | undefined>>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/selectors.ts#L248)
