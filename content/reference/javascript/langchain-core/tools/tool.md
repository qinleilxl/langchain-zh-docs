---
title: tool
kind: function
source: https://reference.langchain.com/javascript/langchain-core/tools/tool
descriptionZh: "根据处理函数和工具定义创建可调用的工具。"
status: translated
qualifiedName: "@langchain/core/tools/tool"
version: 1.4.1
since: 1.4
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tools/index.ts#L652
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

## 签名 {#signature}

```typescript
export function tool<
  SchemaT extends ZodStringV3,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<
    InferInteropZodOutput<SchemaT>,
    ToolOutputT,
    ToolRunnableConfig
  > = RunnableFunc<
    InferInteropZodOutput<SchemaT>,
    ToolOutputT,
    ToolRunnableConfig
  >,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT>
): DynamicTool<InferToolOutputFromFunc<FuncT>, InferToolEventFromFunc<FuncT>>;
```

根据传入的函数、名称、说明和输入模式创建 `StructuredTool` 的实例。

输入模式可以是 Zod 或 JSON Schema，两种模式都支持验证。

省略 `schema`，或提供简单的 Zod 字符串模式、仅接受字符串的 JSON Schema 时，返回 `DynamicTool`。其他模式返回 `DynamicStructuredTool`。下方保留固定版本源码中的所有公开重载。对于接受结构化输入的工具，核心执行流程会根据模式解析或验证输入。

## 其余重载 {#overloads}

```typescript
export function tool<
  SchemaT extends ZodStringV4,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<
    InferInteropZodOutput<SchemaT>,
    ToolOutputT,
    ToolRunnableConfig
  > = RunnableFunc<
    InferInteropZodOutput<SchemaT>,
    ToolOutputT,
    ToolRunnableConfig
  >,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT>
): DynamicTool<InferToolOutputFromFunc<FuncT>, InferToolEventFromFunc<FuncT>>;
```

```typescript
export function tool<
  SchemaT extends ZodObjectV3,
  NameT extends string,
  SchemaOutputT = InferInteropZodOutput<SchemaT>,
  SchemaInputT = InferInteropZodInput<SchemaT>,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig> =
    RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig>,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  InferToolOutputFromFunc<FuncT>,
  InferToolEventFromFunc<FuncT>,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends ZodObjectV4,
  NameT extends string,
  SchemaOutputT = InferInteropZodOutput<SchemaT>,
  SchemaInputT = InferInteropZodInput<SchemaT>,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig> =
    RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig>,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  InferToolOutputFromFunc<FuncT>,
  InferToolEventFromFunc<FuncT>,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends JSONSchema,
  NameT extends string,
  SchemaOutputT = ToolInputSchemaOutputType<SchemaT>,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<
    Parameters<DynamicStructuredToolInput<SchemaT>["func"]>[0],
    ToolOutputT,
    ToolRunnableConfig
  > = RunnableFunc<
    Parameters<DynamicStructuredToolInput<SchemaT>["func"]>[0],
    ToolOutputT,
    ToolRunnableConfig
  >,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  InferToolOutputFromFunc<FuncT>,
  InferToolEventFromFunc<FuncT>,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends InteropZodObject | InteropZodType<string> | JSONSchema =
    InteropZodObject,
  NameT extends string = string,
  SchemaOutputT = ToolInputSchemaOutputType<SchemaT>,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
  FuncT extends RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig> =
    RunnableFunc<SchemaOutputT, ToolOutputT, ToolRunnableConfig>,
>(
  func: FuncT,
  fields: ToolWrapperParams<SchemaT, NameT>
):
  | DynamicStructuredTool<
      SchemaT,
      SchemaOutputT,
      SchemaInputT,
      InferToolOutputFromFunc<FuncT>,
      InferToolEventFromFunc<FuncT>,
      NameT
    >
  | DynamicTool<InferToolOutputFromFunc<FuncT>, InferToolEventFromFunc<FuncT>>;
```

```typescript
export function tool<
  SchemaT extends ZodStringV3,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: InferInteropZodOutput<SchemaT>,
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT>
): DynamicTool<ToolOutputT>;
```

```typescript
export function tool<
  SchemaT extends ZodStringV4,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: InferInteropZodOutput<SchemaT>,
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT>
): DynamicTool<ToolOutputT>;
```

```typescript
export function tool<
  SchemaT extends ZodObjectV3,
  NameT extends string,
  SchemaOutputT = InferInteropZodOutput<SchemaT>,
  SchemaInputT = InferInteropZodInput<SchemaT>,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: SchemaOutputT,
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  ToolOutputT,
  ToolEventType,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends ZodObjectV4,
  NameT extends string,
  SchemaOutputT = InferInteropZodOutput<SchemaT>,
  SchemaInputT = InferInteropZodInput<SchemaT>,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: SchemaOutputT,
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  ToolOutputT,
  ToolEventType,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends JSONSchema,
  NameT extends string,
  SchemaOutputT = ToolInputSchemaOutputType<SchemaT>,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: Parameters<DynamicStructuredToolInput<SchemaT>["func"]>[0],
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT, NameT>
): DynamicStructuredTool<
  SchemaT,
  SchemaOutputT,
  SchemaInputT,
  ToolOutputT,
  ToolEventType,
  NameT
>;
```

```typescript
export function tool<
  SchemaT extends InteropZodObject | InteropZodType<string> | JSONSchema =
    InteropZodObject,
  NameT extends string = string,
  SchemaOutputT = ToolInputSchemaOutputType<SchemaT>,
  SchemaInputT = ToolInputSchemaInputType<SchemaT>,
  ToolOutputT = ToolOutputType,
  TState = unknown,
  TContext = unknown,
>(
  func: (
    input: SchemaOutputT,
    runtime: ToolRuntime<TState, TContext>
  ) => ToolOutputT | Promise<ToolOutputT>,
  fields: ToolWrapperParams<SchemaT, NameT>
):
  | DynamicStructuredTool<
      SchemaT,
      SchemaOutputT,
      SchemaInputT,
      ToolOutputT,
      ToolEventType,
      NameT
    >
  | DynamicTool<ToolOutputT>;
```

## 参数 {#parameters}

### `func` {#func}

类型：`FuncT`。

调用工具时执行的处理函数。

### `fields` {#fields}

类型：`ToolWrapperParams<SchemaT>`。

工具定义对象，其类型为 `ToolWrapperParams<SchemaT>`。

相关类型：[`ToolWrapperParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams)。

- `name`：工具名称。
- `description`：工具说明，可省略；默认取输入模式上的说明，最后回退到 `${fields.name} tool`。
- `schema`：Zod 模式或 JSON Schema，可省略。不提供时，工具采用字符串输入。

## 返回值 {#returns}

返回新工具：字符串输入使用 `DynamicTool`，结构化输入使用 `DynamicStructuredTool`。根据所选重载和处理函数的类型推导最终输出和流式事件类型。

## 相关指南 {#related-docs}

- [添加自定义搜索工具、记忆和计划](https://docs.langchain.com/langsmith/managed-deep-agents-tutorial)
- [为 Managed Deep Agents 添加沙盒](https://docs.langchain.com/langsmith/managed-deep-agents-sandboxes)
- [为 Managed Deep Agents 添加自定义工具](https://docs.langchain.com/langsmith/managed-deep-agents-tools)
- [为 Managed Deep Agents 添加计划](https://docs.langchain.com/langsmith/managed-deep-agents-schedules)
- [智能体评估](https://docs.langchain.com/oss/javascript/langchain/test/evals)

相关类型：[`ZodStringV3`](https://reference.langchain.com/javascript/langchain-core/utils/types/ZodStringV3)、[`RunnableFunc`](https://reference.langchain.com/javascript/langchain-core/runnables/RunnableFunc)、[`InferInteropZodOutput`](https://reference.langchain.com/javascript/langchain-core/utils/types/InferInteropZodOutput)、[`ToolWrapperParams`](https://reference.langchain.com/javascript/langchain-core/tools/ToolWrapperParams)、[`DynamicTool`](https://reference.langchain.com/javascript/langchain-core/tools/DynamicTool)。

