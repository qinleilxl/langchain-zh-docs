---
title: ToolRuntime
kind: alias
source: https://reference.langchain.com/javascript/langchain-core/tools/ToolRuntime
descriptionZh: "工具处理函数可读取的运行时配置、状态和上下文。"
status: translated
qualifiedName: "@langchain/core/tools/ToolRuntime"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/types.ts#L541
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export type ToolRuntime<
  TState = unknown,
  TContext = unknown,
> = RunnableConfig & {
  state: TState extends InteropZodObject
    ? InferInteropZodOutput<TState>
    : TState extends Record<string, unknown>
      ? TState
      : unknown;
  toolCallId: string;
  toolCall?: ToolCall;
  config: ToolRunnableConfig;
  context: TContext extends InteropZodObject
    ? InferInteropZodOutput<TContext>
    : TContext extends Record<string, unknown>
      ? TContext
      : unknown;
  store: BaseStore<string, unknown> | null;
  writer: ((chunk: unknown) => void) | null;
};
```

工具执行系统可以自动向工具传入的运行时上下文。

上游说明用 `tool_runtime` 指代工具的运行时参数；TypeScript 示例把第二个参数声明为 `runtime: ToolRuntime`。运行时对象提供以下内容：

- `state`：当前图的状态。
- `toolCallId`：当前工具调用的 ID。
- `toolCall`：当前工具调用（如果有）。
- `config`：本次运行的 `RunnableConfig`，具体为 `ToolRunnableConfig`。
- `context`：运行时上下文。
- `store`：用于持久化数据的 `BaseStore` 实例；未设置时为 `null`。
- `writer`：用于发送流式输出的写入器；未设置时为 `null`。

不需要额外用 `Annotated` 包装该参数。

工具中的运行时对象由调用方或智能体执行器提供。示例中的 `createAgent`、`model` 和 `contextSchema` 由调用方另行定义。

## 相关指南 {#related-docs}

- [任务交接](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs)
- [工具](https://docs.langchain.com/oss/javascript/langchain/tools)

相关类型：[`RunnableConfig`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableConfig)。

## 示例 {#examples}

```typescript
import { tool, type ToolRuntime } from "@langchain/core/tools";
import { z } from "zod";

const stateSchema = z.object({
  messages: z.array(z.any()),
  userId: z.string().optional(),
});

const greet = tool(
  async ({ name }, runtime: ToolRuntime<typeof stateSchema>) => {
    // Access state
    const messages = runtime.state.messages;

    // Access tool_call_id
    console.log(`Tool call ID: ${runtime.toolCallId}`);

    // Access config
    console.log(`Run ID: ${runtime.config.runId}`);

    // Access runtime context
    const userId = runtime.context?.userId;

    // Access store
    await runtime.store?.mset([["key", "value"]]);

    // Stream output
    runtime.writer?.("Processing...");

    return `Hello! User ID: ${runtime.state.userId || "unknown"} ${name}`;
  },
  {
    name: "greet",
    description: "Use this to greet the user once you found their info.",
    schema: z.object({ name: z.string() }),
    stateSchema,
  }
);

const agent = createAgent({
  model,
  tools: [greet],
  stateSchema,
  contextSchema,
});
```

