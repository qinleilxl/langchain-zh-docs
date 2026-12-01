---
title: DefaultAgentTypeConfig
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/DefaultAgentTypeConfig
descriptionZh: "为未显式提供类型参数的智能体定义默认类型。"
status: translated
qualifiedName: "langchain/browser/DefaultAgentTypeConfig"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/types.ts#L135
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

为未显式提供类型参数的智能体定义默认类型。

## 签名 {#signature}

```typescript
export interface DefaultAgentTypeConfig extends AgentTypeConfig {
  Response: Record<string, any>;
  State: undefined;
  Context: AnyAnnotationRoot;
  Middleware: readonly AnyAgentMiddleware[];
  Tools: readonly (ClientTool | ServerTool)[];
  StreamTransformers: readonly [];
}
```

此接口继承 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)，并将各类型泛型收窄为下列默认值。

## 继承关系 {#extends}

- [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig)

## 属性 {#properties}

### `Context` {#member-Context-0}

类型：`AnyAnnotationRoot`。智能体运行上下文的 schema 类型。

### `Middleware` {#member-Middleware-1}

类型：`readonly AnyAgentMiddleware[]`。中间件数组的类型。

### `Response` {#member-Response-2}

类型：`Record<string, any>`。用 `responseFormat` 时的结构化响应类型。

### `State` {#member-State-3}

类型：`undefined`。智能体自定义状态的 schema 类型。

### `StreamTransformers` {#member-StreamTransformers-4}

类型：`readonly []`。流转换器工厂元组，用于推导 `streamEvents(..., { version: "v3" })` 返回流上的 `run.extensions`。

### `Tools` {#member-Tools-5}

类型：`readonly (ClientTool | ServerTool)[]`。智能体与中间件注册的工具合并后的类型。

## 继承自 AgentTypeConfig 的属性 {#inherited-properties}

### [`Context`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/Context) {#inherited-AgentTypeConfig-Context-0}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `Context` 属性。

### [`Middleware`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/Middleware) {#inherited-AgentTypeConfig-Middleware-1}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `Middleware` 属性。

### [`Response`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/Response) {#inherited-AgentTypeConfig-Response-2}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `Response` 属性。

### [`State`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/State) {#inherited-AgentTypeConfig-State-3}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `State` 属性。

### [`StreamTransformers`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/StreamTransformers) {#inherited-AgentTypeConfig-StreamTransformers-4}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `StreamTransformers` 属性。

### [`Tools`](https://reference.langchain.com/javascript/langchain/index/AgentTypeConfig/Tools) {#inherited-AgentTypeConfig-Tools-5}

继承定义见 [`AgentTypeConfig`](https://reference.langchain.com/javascript/langchain/browser/AgentTypeConfig)；当前默认类型见本页对应的 `Tools` 属性。

