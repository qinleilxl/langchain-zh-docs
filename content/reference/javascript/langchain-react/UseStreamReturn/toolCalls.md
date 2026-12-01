---
title: "toolCalls"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/toolCalls"
descriptionZh: "从 `tools` 通道组装出的根命名空间工具调用。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/toolCalls"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L128"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# toolCalls

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-toolCalls-13)。

从 `tools` 通道组装出的根命名空间工具调用。每项都是已解析的 `AssembledToolCall`，包含名称、参数和 ID，可用于审批界面或传给无界面工具处理程序。

使用智能体品牌类型或工具列表为流声明类型时，条目会通过 `InferToolCalls` 收窄。此字段等价于不指定目标的 `useToolCalls(stream)`。

## 签名 {#signature}

```javascript
toolCalls: InferToolCalls<T>[]
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L128)。
