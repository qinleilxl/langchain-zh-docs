---
title: MiddlewareTypeConfig
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/MiddlewareTypeConfig
descriptionZh: "在一个接口中汇总中间件所需的泛型配置。"
status: translated
qualifiedName: "langchain/browser/MiddlewareTypeConfig"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/middleware/types.ts#L66
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

在一个接口中汇总中间件所需的泛型配置。

## 签名 {#signature}

```typescript
export interface MiddlewareTypeConfig<
  TSchema extends StateDefinitionInit | undefined =
    | StateDefinitionInit
    | undefined,
  TContextSchema extends
    | InteropZodObject
    | InteropZodDefault<InteropZodObject>
    | InteropZodOptional<InteropZodObject>
    | undefined =
    | InteropZodObject
    | InteropZodDefault<InteropZodObject>
    | InteropZodOptional<InteropZodObject>
    | undefined,
  TFullContext = any,
  TTools extends readonly (ClientTool | ServerTool)[] = readonly (
    | ClientTool
    | ServerTool
  )[],
  TStreamTransformers extends ReadonlyArray<() => StreamTransformer<any>> =
    ReadonlyArray<() => StreamTransformer<any>>,
> {
  Schema: TSchema;
  ContextSchema: TContextSchema;
  FullContext: TFullContext;
  Tools: TTools;
  StreamTransformers: TStreamTransformers;
}
```

将各泛型类型放在一起可以缩短函数签名，并方便扩展中间件的类型配置。

## 属性 {#properties}

### `ContextSchema` {#member-ContextSchema-0}

类型：`TContextSchema`。中间件上下文的 schema 类型。

### `FullContext` {#member-FullContext-1}

类型：`TFullContext`。钩子可读取的完整上下文类型。

### `Schema` {#member-Schema-2}

类型：`TSchema`。中间件状态的 schema 类型。

### `StreamTransformers` {#member-StreamTransformers-3}

类型：`TStreamTransformers`。由中间件注册的流转换器工厂类型。

### `Tools` {#member-Tools-4}

类型：`TTools`。中间件工具数组的类型。

## 示例 {#examples}

```typescript
// Define a type configuration
type MyMiddlewareTypes = MiddlewareTypeConfig<
  typeof myStateSchema,
  typeof myContextSchema,
  MyContextType,
  typeof myTools
>;
```

