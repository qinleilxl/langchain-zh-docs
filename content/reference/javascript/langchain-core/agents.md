---
title: agents
kind: module
source: https://reference.langchain.com/javascript/langchain-core/agents
descriptionZh: "表示智能体的一次行动、工具观察和最终输出的 TypeScript 类型。"
status: translated
qualifiedName: "@langchain/core/agents"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/agents.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

行动记录描述智能体选择的工具；执行之后用步骤记录把行动和工具的观察结果关联起来；结束记录用来保存最终返回值。这组类型用于描述流程数据，不会自己调用工具。

## 导入 {#signature}

```typescript
import { type AgentAction, type AgentFinish, type AgentStep } from "@langchain/core/agents";
```

## 类型别名 {#type-aliases}

### [`AgentAction`](https://reference.langchain.com/javascript/langchain-core/agents/AgentAction) {#member-AgentAction-0}

智能体请求执行的动作，包括工具名、工具输入和日志。

### [`AgentFinish`](https://reference.langchain.com/javascript/langchain-core/agents/AgentFinish) {#member-AgentFinish-1}

智能体结束时返回的值和日志。

### [`AgentStep`](https://reference.langchain.com/javascript/langchain-core/agents/AgentStep) {#member-AgentStep-2}

将某次智能体动作与该动作产生的观察结果配对。
