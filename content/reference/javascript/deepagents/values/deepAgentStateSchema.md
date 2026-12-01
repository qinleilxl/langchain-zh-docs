---
title: deepAgentStateSchema
kind: function
source: https://reference.langchain.com/javascript/deepagents/values/deepAgentStateSchema
descriptionZh: 构建 Deep Agent 或子智能体的状态模式，为调用方未定义的键补上增量通道。
status: translated
qualifiedName: deepagents/deepAgentStateSchema
version: 1.17.0
sourceDate: 2026-11-17
codeSource: https://github.com/langchain-ai/deepagentsjs/blob/67d83a25ac29617c46e71a0e1f749f12a1dc53f6/libs/deepagents/src/values.ts#L54
licenseSource: https://github.com/langchain-ai/deepagentsjs/blob/67d83a25ac29617c46e71a0e1f749f12a1dc53f6/LICENSE
---

# deepAgentStateSchema

> `deepagents`

构建 Deep Agent 或子智能体的状态模式：保留调用方定义的字段，并为其未定义的每个键补上增量通道（delta channels）。

由于 `StateSchema` 不能直接容纳一个 Zod 对象，这里会按照 LangChain 的 `createAgent` 读取模式的方式逐字段复制，并保留注册在 Zod v4 字段上的归约器（reducer）。`createAgent` 不识别的输入，这里也会忽略。该行为与 LangChain 1.6.0 中的 `createAgentState`（`dist/agents/annotation.js`）一致；若 LangChain 改变读取状态模式的方式，需要重新核对。

## 签名 {#signature}

```javascript
deepAgentStateSchema(stateSchema?: InteropZodObject | AnyStateSchema): AnyStateSchema
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `stateSchema` | `InteropZodObject \| AnyStateSchema` | 否 | |

## 返回值 {#returns}

`AnyStateSchema`
