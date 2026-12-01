---
title: "StreamProvider"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/StreamProvider"
descriptionZh: "通过 React Context 让后代组件共享一个 `useStream` 实例。"
status: "translated"
qualifiedName: "@langchain/react/StreamProvider"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/context.tsx#L83"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# StreamProvider

> `@langchain/react`

通过 React Context 将一个共享的 `useStream` 实例提供给所有后代组件。

当一个子树中的多个组件都需要访问同一份流状态（如消息、加载状态、错误和中断）时，可用 `StreamProvider`，无需逐层传递 props。

## 签名 {#signature}

```javascript
StreamProvider<T = Record<string, unknown>>(props: StreamProviderProps<T> | StreamProviderCustomProps<T>): ReactNode
```

## 参数 {#parameters}

### `props` {#props}

类型：`StreamProviderProps<T> | StreamProviderCustomProps<T>`。必填。

## 返回值 {#returns}

`ReactNode`

## 示例 {#examples}

### 示例 1

```tsx
import { StreamProvider, useStreamContext } from "@langchain/react";

function App() {
  return (
    <StreamProvider assistantId="agent" apiUrl="http://localhost:2024">
      <ChatHeader />
      <MessageList />
      <MessageInput />
    </StreamProvider>
  );
}

function ChatHeader() {
  const { isLoading, error } = useStreamContext();
  return (
    <header>
      {isLoading && <span>Thinking...</span>}
      {error && <span>Error</span>}
    </header>
  );
}
```

### 示例 2

```tsx
<StreamProvider assistantId="researcher" apiUrl="http://localhost:2024">
  <ResearchPanel />
</StreamProvider>
<StreamProvider assistantId="writer" apiUrl="http://localhost:2024">
  <WriterPanel />
</StreamProvider>
```
