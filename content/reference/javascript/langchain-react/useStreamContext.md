---
title: "useStreamContext"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/useStreamContext"
descriptionZh: "从最近的 `StreamProvider` 获取共享流实例。"
status: "translated"
qualifiedName: "@langchain/react/useStreamContext"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/context.tsx#L115"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# useStreamContext

> `@langchain/react`

从最近的 `StreamProvider` 获取共享流实例。在提供者之外调用此 Hook 会抛出错误。

## 相关指南 {#related-docs}

- [如何用 LangGraph 实现生成式用户界面](https://docs.langchain.com/langsmith/generative-ui-react)

## 签名 {#signature}

```javascript
useStreamContext<T = Record<string, unknown>>(): UseStreamReturn<T>
```

## 返回值 {#returns}

`UseStreamReturn<T>`

## 示例 {#examples}

### 示例 1

```tsx
function MessageList() {
  const { messages } = useStreamContext();
  return messages.map((m, i) => <div key={m.id ?? i}>{String(m.content)}</div>);
}
```

### 示例 2

```tsx
import type { agent } from "./agent";

function Chat() {
  const { toolCalls } = useStreamContext<typeof agent>();
}
```
