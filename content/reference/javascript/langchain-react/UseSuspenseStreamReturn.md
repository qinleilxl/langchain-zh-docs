---
title: "UseSuspenseStreamReturn"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/UseSuspenseStreamReturn"
descriptionZh: "使用 Suspense 处理初始加载时的流返回类型。"
status: "translated"
qualifiedName: "@langchain/react/UseSuspenseStreamReturn"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/suspense-stream.ts#L54"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# UseSuspenseStreamReturn

> `@langchain/react`

`useSuspenseStream` 的返回类型。与 `UseStreamReturn` 的接口相同，只有以下差异：

- 移除了 `isLoading`、`isThreadLoading` 和 `hydrationPromise`；这些阶段由 Suspense 和错误边界处理。
- 增加了 `isStreaming: boolean`，让调用者可以显示流式处理指示器，并与初次加载挂起的状态区分开。

## 签名 {#signature}

```javascript
UseSuspenseStreamReturn: Omit<UseStreamReturn<T, InterruptType, ConfigurableType>, "isLoading" | "isThreadLoading" | "hydrationPromise"> & __type
```
