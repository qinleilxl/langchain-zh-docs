---
title: "subagents"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subagents"
descriptionZh: "根运行中发现的子智能体。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/subagents"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L184"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# subagents

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-subagents-9)。

根运行中发现的子智能体。流以 DeepAgent 品牌类型声明时，键会收窄为该品牌中声明的子智能体名称，即 `keyof InferSubagentStates<T>`。

## 签名 {#signature}

```javascript
subagents: ReadonlyMap<keyof SubagentStates & string extends never ? string : keyof SubagentStates & string, SubagentDiscoverySnapshot>
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L184)。
