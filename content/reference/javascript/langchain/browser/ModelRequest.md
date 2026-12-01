---
title: ModelRequest
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/ModelRequest
descriptionZh: "表示模型调用包装钩子收到的本次请求。"
status: translated
qualifiedName: "langchain/browser/ModelRequest"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/nodes/types.ts#L15
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

表示模型调用包装钩子收到的本次请求。

## 签名 {#signature}

```typescript
export interface ModelRequest<
  TState extends Record<string, unknown> = Record<string, unknown>,
  TContext = unknown,
  TResponseFormat extends ResponseFormatInput = ResponseFormatInput,
> {
  model: LanguageModelLike;
  messages: BaseMessage[];
  systemPrompt: string;
  systemMessage: SystemMessage;
  toolChoice?:
    | "auto"
    | "none"
    | "required"
    | { type: "function"; function: { name: string } };

  tools: (ServerTool | ClientTool)[];

  state: TState & AgentBuiltInState;

  responseFormat?: TResponseFormat;

  runtime: Runtime<TContext>;

  modelSettings?: Record<string, unknown>;
}
```

[`WrapModelCallHook`](https://reference.langchain.com/javascript/langchain/browser/WrapModelCallHook) 可以选取要改写的字段，然后把更新后的完整请求交给处理函数。接收到的 `ModelRequest` 既有必填字段，也有可选字段；以签名为准。

## 属性 {#properties}

### `messages` {#member-messages-0}

类型：`BaseMessage[]`。要发往模型的消息。

### `model` {#member-model-1}

类型：`LanguageModelLike`。该步骤使用的模型。

### `modelSettings` {#member-modelSettings-2}

类型：`Record<string, unknown>`。可选。通过模型的 `bindTools()` 应用的附加设置，例如请求头或容器标识。模型会在每次请求时重新绑定，因此可以按调用调整。

```typescript
modelSettings: {
  headers: { "anthropic-beta": "code-execution-2025-08-25" },
  container: "container_abc123"
}
```

### `responseFormat` {#member-responseFormat-3}

类型：`TResponseFormat`。可选。本步骤的结构化输出配置。中间件可在运行时启用或更改该配置。

### `runtime` {#member-runtime-4}

类型：`Runtime<TContext>`。本次运行的上下文，包含元数据、信号、流写入器以及中断能力等信息。

### `state` {#member-state-5}

类型：`TState & AgentBuiltInState`。智能体当前的状态，由内置状态与中间件状态合并得到。

### `systemMessage` {#member-systemMessage-6}

类型：`SystemMessage`。该步骤的系统消息。智能体没有配置 `systemPrompt` 时，默认使用空的 `SystemMessage`。下面分别演示如何附加文本，以及如何加入带有 Anthropic 缓存控制的内容块。

```typescript
wrapModelCall: async (request, handler) => {
  return handler({
    ...request,
    systemMessage: request.systemMessage.concat("something")
  });
}
```

```typescript
wrapModelCall: async (request, handler) => {
  return handler({
    ...request,
    systemMessage: request.systemMessage.concat(
      new SystemMessage({
        content: [{
          type: "text",
          text: "something",
          cache_control: { type: "ephemeral", ttl: "1m" }
        }],
      })
    ),
  });
}
```

### `toolChoice` {#member-toolChoice-7}

类型：`"required" | "auto" | "none" | __type`。可选。指定模型如何选择工具。`"auto"` 允许由模型决定是否调用；`"none"` 只生成消息；`"required"` 要求调用一个或多个工具；也可用 `{ type: "function", function: { name: string } }` 指定名称。实际支持的格式取决于模型。

### `tools` {#member-tools-8}

类型：`(ServerTool | ClientTool)[]`。该步骤可供模型使用的工具。

### `systemPrompt` {#member-systemPrompt-9}

类型：`string`。已弃用。此字段是该步骤的纯文本系统提示词，默认值为空字符串。请使用 [`systemMessage`](#member-systemMessage-6)。

