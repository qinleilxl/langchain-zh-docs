---
title: useExtension
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useExtension
descriptionZh: 在指定命名空间订阅一个自定义扩展通道的最新值。
status: translated
qualifiedName: @langchain/react/useExtension
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L294
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useExtension

> `@langchain/react`

订阅 `custom:<name>` 流扩展，读取转换器在目标命名空间发出的最新数据。

该 Hook 只返回最新值，并会在先后执行的运行之间继续订阅，适合展示进度、分数或状态等当前信息。若需要完整的事件记录而不是最新数据，请改用 [`useChannel`](https://reference.langchain.com/javascript/langchain-react/useChannel)。

## 签名 {#signature}

```javascript
useExtension<T = unknown>(stream: AnyStream, name: string, target?: SelectorTarget): T | undefined
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `name` | `string` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`T | undefined`
