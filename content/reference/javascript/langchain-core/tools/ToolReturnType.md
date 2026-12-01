---
title: ToolReturnType
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolReturnType
descriptionZh: "根据输入、调用配置和原始结果推导工具返回类型。"
status: translated
qualifiedName: "@langchain/core/tools/ToolReturnType"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L64
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ToolReturnType<TInput, TConfig, TOutput> =
  TOutput extends DirectToolOutput
    ? TOutput
    : TConfig extends { toolCall: { id: string } }
      ? ToolMessage
      : TConfig extends { toolCall: { id: undefined } }
        ? TOutput
        : TConfig extends { toolCall: { id?: string } }
          ? TOutput | ToolMessage
          : TInput extends ToolCall
            ? ToolMessage
            : TOutput;
```

决定 `StructuredTool.invoke()` 返回类型的条件类型。

- 如果原始输出符合 `DirectToolOutput`，原样返回。
- 如果配置中的 `toolCall.id` 为字符串，返回 `ToolMessage`。如果该 `id` 明确为 `undefined`，返回原始输出；如果它可选，返回类型是两者的联合。
- 若配置不能确定返回类型，输入是 `ToolCall` 时返回 `ToolMessage`，否则返回原始输出。

相关类型：[`DirectToolOutput`](https://reference.langchain.com/javascript/langchain-core/messages/tool/DirectToolOutput)、[`ToolMessage`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolMessage)、[`ToolCall`](https://reference.langchain.com/javascript/langchain-core/messages/tool/ToolCall)。

