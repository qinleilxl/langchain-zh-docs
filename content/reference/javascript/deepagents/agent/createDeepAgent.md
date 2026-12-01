---
title: createDeepAgent
kind: function
source: https://reference.langchain.com/javascript/deepagents/agent/createDeepAgent
descriptionZh: 创建 Deep Agent，并配置技能、记忆、子智能体与中间件。
status: translated
qualifiedName: deepagents/createDeepAgent
version: 1.16.5
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagentsjs/blob/8dfe78a50ba2f346ec0782e7d259656d3b3d60ca/libs/deepagents/src/agent.ts#L148
licenseSource: https://github.com/langchain-ai/deepagentsjs/blob/8dfe78a50ba2f346ec0782e7d259656d3b3d60ca/LICENSE
---

# createDeepAgent

> `deepagents`

创建 Deep Agent。

这是用 `deepagents` 构建生产型智能体的主要入口。默认运行时提供文件系统、任务、子智能体和摘要；还可以启用技能、记忆、需要人工参与的中断、异步子智能体和自定义中间件。

运行时提供明确的默认配置，开箱即用。即使自定义行为，中间件的顺序仍是确定的。

## 签名 {#signature}

```javascript
createDeepAgent<TResponse extends SupportedResponseFormat = SupportedResponseFormat, ContextSchema extends InteropZodObject = InteropZodObject, TMiddleware extends readonly AgentMiddleware<any, any, any, readonly ClientTool | ServerTool[], readonly () => StreamTransformer<any>[]>[] = readonly [], TSubagents extends readonly AnySubAgent[] = readonly [], TTools extends readonly ClientTool | ServerTool[] = readonly [], TStreamTransformers extends readonly () => StreamTransformer<any>[] = readonly [], TStateSchema extends InteropZodObject | AnyStateSchema | undefined = undefined, TSkills extends readonly string[] | undefined = undefined>(params: CreateDeepAgentParams<TResponse, ContextSchema, TMiddleware, TSubagents, TTools, TStreamTransformers, TStateSchema, TSkills> = ...): DeepAgent<DeepAgentTypeConfig<InferStructuredResponse<TResponse>, TStateSchema, ContextSchema, readonly [InferOptionalMiddleware<TSkills>, AgentMiddleware<StateSchema<__type>, undefined, unknown, DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "ls"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | __type[] | __type[], unknown, "read_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "write_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "edit_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "delete"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "glob"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "grep"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string, unknown, "execute">[], readonly []>, AgentMiddleware<undefined, undefined, unknown, readonly [DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | Command<unknown, Record<string, unknown>, string>, unknown, "task">], readonly []>, AgentMiddleware<ZodObject<__type, $strip>, undefined, unknown, readonly ClientTool | ServerTool[], readonly []>, AgentMiddleware<undefined, undefined, unknown, readonly ClientTool | ServerTool[], readonly []>, TMiddleware, FlattenSubAgentMiddleware<TSubagents>], TTools, TSubagents, TStreamTransformers>>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `params` | `CreateDeepAgentParams<TResponse, ContextSchema, TMiddleware, TSubagents, TTools, TStreamTransformers, TStateSchema, TSkills>` | 否 | 智能体的配置参数，可省略（上游签名用 `...` 表示默认值）。 |

## 返回值 {#returns}

`DeepAgent<DeepAgentTypeConfig<InferStructuredResponse<TResponse>, TStateSchema, ContextSchema, readonly [InferOptionalMiddleware<TSkills>, AgentMiddleware<StateSchema<__type>, undefined, unknown, DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "ls"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | __type[] | __type[], unknown, "read_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "write_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "edit_file"> | DynamicStructuredTool<ZodPreprocess<ZodObject<__type, $strip>, unknown>, __type, unknown, ToolMessage<MessageStructure<MessageToolSet>> | Command<unknown, __type, string>, unknown, "delete"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "glob"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | ToolMessage<MessageStructure<MessageToolSet>>, unknown, "grep"> | DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string, unknown, "execute">[], readonly []>, AgentMiddleware<undefined, undefined, unknown, readonly [DynamicStructuredTool<ZodObject<__type, $strip>, __type, __type, string | Command<unknown, Record<string, unknown>, string>, unknown, "task">], readonly []>, AgentMiddleware<ZodObject<__type, $strip>, undefined, unknown, readonly ClientTool | ServerTool[], readonly []>, AgentMiddleware<undefined, undefined, unknown, readonly ClientTool | ServerTool[], readonly []>, TMiddleware, FlattenSubAgentMiddleware<TSubagents>], TTools, TSubagents, TStreamTransformers>>`

类型已推导出状态与响应结构的 Deep Agent 实例。

## 示例 {#examples}

```typescript
// Custom state from middleware and/or the agent stateSchema param — both are merged
const ResearchMiddleware = createMiddleware({
  name: "ResearchMiddleware",
  stateSchema: z.object({ research: z.string().default("") }),
});

const agent = createDeepAgent({
  middleware: [ResearchMiddleware],
  stateSchema: z.object({ author: z.string().default("Me") }),
});

const result = await agent.invoke({ messages: [...] });
// result.research and result.author are properly typed as strings
```
