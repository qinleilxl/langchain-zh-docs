---
title: useToolCalls
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useToolCalls
descriptionZh: 读取根线程或指定命名空间中组装好的工具调用。
status: translated
qualifiedName: @langchain/react/useToolCalls
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L203
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useToolCalls

> `@langchain/react`

订阅指定范围内的 `tools`（工具调用）流。目标和生命周期规则与 [`useMessages`](https://reference.langchain.com/javascript/langchain-react/useMessages) 一致；在根级调用时直接返回 `stream.toolCalls`。

可通过泛型 `T` 缩小返回数组中工具调用的类型。支持两类输入：

- 带类型标记的智能体（`typeof agent`）：由 `InferToolCalls` 根据智能体声明的工具推导联合类型。
- LangGraph 工具数组（`typeof tools`）：也由 `InferToolCalls` 推导联合类型，与 `ToolCallsFromTools` 的推导方式对应。

省略泛型时，返回控制器使用的普通 `AssembledToolCall[]` 联合类型。

## 签名 {#signature}

```javascript
useToolCalls(stream: AnyStream, target?: SelectorTarget): AssembledToolCall<string, unknown, unknown>[]
```

显式指定工具类型的重载（见固定版本源码）：

```typescript
export function useToolCalls<T>(
  stream: AnyStream,
  target?: SelectorTarget
): InferToolCalls<T>[];
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `AnyStream` | 是 |  |
| `target` | `SelectorTarget` | 否 |  |

## 返回值 {#returns}

`AssembledToolCall<string, unknown, unknown>[]`
