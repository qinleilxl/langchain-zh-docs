---
title: ToolCallRequest
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/ToolCallRequest
descriptionZh: "表示 wrapToolCall 钩子收到的一次工具调用请求。"
status: translated
qualifiedName: "langchain/browser/ToolCallRequest"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L146
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

表示 wrapToolCall 钩子收到的一次工具调用请求。

## 签名 {#signature}

```typescript
export interface ToolCallRequest<
  TState extends Record<string, unknown> = Record<string, unknown>,
  TContext = unknown,
> {
  toolCall: ToolCall;
  tool: ClientTool | ServerTool | undefined;
  state: TState & AgentBuiltInState;
  runtime: Runtime<TContext>;
}
```

请求中包含待执行的调用、工具实现、智能体当前状态及运行时。

## 相关指南 {#related-docs}

- [人工介入](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop)

## 属性 {#properties}

### `runtime` {#member-runtime-0}

类型：`Runtime<TContext>`。运行时上下文，提供元数据、中止信号、流写入器和中断功能等。

### `state` {#member-state-1}

类型：`TState & AgentBuiltInState`。当前的智能体状态，包含内置状态和中间件状态。

### `tool` {#member-tool-2}

类型：`ClientTool | ServerTool | undefined`。被调用的工具，可用于读取名称、描述和 schema。若它是在运行中注册、创建智能体时未声明的动态工具，此字段可能为 `undefined`。中间件可复制请求、填入具体工具，再调用处理函数。

```typescript
wrapToolCall: async (request, handler) => {
  if (request.toolCall.name === "dynamic_tool" && !request.tool) {
    // Provide the tool implementation for dynamically registered tools
    return handler({ ...request, tool: myDynamicTool });
  }
  return handler(request);
}
```

### `toolCall` {#member-toolCall-3}

类型：`ToolCall`。待执行的工具调用，包括工具名称和调用参数等信息。

