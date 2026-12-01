---
title: "InferToolOutput"
kind: "type"
source: "https://reference.langchain.com/javascript/langchain-react/InferToolOutput"
descriptionZh: "推断 LangChain 工具执行成功时的返回类型。"
status: "translated"
qualifiedName: "@langchain/react/InferToolOutput"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/types.messages.ts#L171"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# InferToolOutput

> `@langchain/react`

推断 LangChain 工具执行成功时的返回类型。

解析顺序与 `InferToolInput` 一致：先 `func`，再 `invoke`，最后 `_call`。这样即使跨包访问时 `_call` 是 `protected`，也能正常推断。

## 签名 {#signature}

```javascript
InferToolOutput: T extends __type ? Out : T extends __type ? UnwrapToolFuncOutput<R> : T extends __type ? Out : T extends __type ? UnwrapToolFuncOutput<R> : unknown
```

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
