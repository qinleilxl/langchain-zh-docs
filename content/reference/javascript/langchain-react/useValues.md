---
title: useValues
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useValues
descriptionZh: 读取根线程或指定命名空间的最新状态值。
status: translated
qualifiedName: @langchain/react/useValues
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L248
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useValues

> `@langchain/react`

订阅指定范围的 `values` 流，读取该命名空间最近发出的状态数据。在根级调用等同于读取 `stream.values`。

如果状态包含 `messages` 数组，消息会被转换为 `BaseMessage` 实例，与根级投影保持一致。

类型规则：

- **根级**（`useValues(stream)`）：返回创建此句柄时 `useStream<State>()` 声明的 `StateType`，不必显式指定泛型。返回值不可空，因为根快照始终有 `values`，没有数据时回退到 `initialValues ?? {}`。
- **指定范围**（`useValues(stream, target)`）：返回结构可能不同于根状态，例如子智能体返回自己的子状态。应显式标注期望的结构，如 `useValues<SubagentState>(stream, sub)`。不指定时，类型默认为 `unknown`。在投影收到数据前会返回 `undefined`。

## 签名 {#signature}

```javascript
useValues<StateType extends object>(stream: StreamHandle<StateType>): StateType
```

其他公开重载（见固定版本源码）：

```typescript
export function useValues<T>(stream: AnyStream): InferStateType<T>;
export function useValues<T = unknown>(
  stream: AnyStream,
  target: SelectorTarget,
  options?: { messagesKey?: string }
): T | undefined;
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `stream` | `StreamHandle<StateType>` | 是 |  |

## 返回值 {#returns}

`StateType`
