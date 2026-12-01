---
title: useSuspenseStream
kind: function
source: https://reference.langchain.com/javascript/langchain-react/useSuspenseStream
descriptionZh: 使用 React Suspense 等待现有线程的初始状态恢复。
status: translated
qualifiedName: @langchain/react/useSuspenseStream
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/suspense-stream.ts#L127
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE
---

# useSuspenseStream

> `@langchain/react`

将 `useStream` 与 React Suspense 配合使用。绑定已有线程时，如果初始恢复还未完成，Hook 会抛出缓存的 Promise，由最近的 Suspense 边界显示等待界面。初始恢复失败时，错误交给最近的错误边界。运行中的流错误仍由流句柄提供，界面可保留已接收的内容。

## 签名 {#signature}

```javascript
useSuspenseStream<T = Record<string, unknown>>(options: UseStreamOptions<InferStateType<T>>): UseSuspenseStreamReturn<T>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `options` | `UseStreamOptions<InferStateType<T>>` | 是 |  |

## 返回值 {#returns}

`UseSuspenseStreamReturn<T>`
