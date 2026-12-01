---
title: tracers/tracer_langchain
kind: module
source: https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain
descriptionZh: "向 LangSmith 发送运行追踪，并控制记录的输入和输出。"
status: translated
qualifiedName: "@langchain/core/tracers/tracer_langchain"
version: 1.4.1
sourceDate: 2026-11-15
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/src/tracers/tracer_langchain.ts#L1
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain-core/LICENSE
---

`LangChainTracer` 负责向 LangSmith 记录运行。可以用 `TracePolicy` 调整发送的输入或输出。

## 导入 {#signature}

将省略号替换为要导入的符号。

```typescript
import { ... } from "@langchain/core/tracers/tracer_langchain";
```

## 函数 {#functions}

### [`omitPayload`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/omitPayload) {#member-omitPayload-0}

将记录中的载荷替换为空对象，同时保留运行本身、计时信息和子运行。可用作 `TracePolicy` 的 `processInputs` 或 `processOutputs`，也可同时用于两者。

## 类 {#classes}

### [`LangChainTracer`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/LangChainTracer) {#member-LangChainTracer-0}

继承 `BaseTracer`，负责向 LangSmith 记录运行；构造参数采用 `LangChainTracerFields`。

## 接口 {#interfaces}

### [`LangChainTracerFields`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/LangChainTracerFields) {#member-LangChainTracerFields-0}

继承 `BaseCallbackHandlerInput`。可以指定回调处理器应忽略哪些事件，也可配置 LangSmith 项目、客户端、标签等追踪选项。

### [`Run`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/Run) {#member-Run-1}

LangSmith 运行记录，带有运行 ID、子运行及顺序信息。

### [`RunCreate2`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/RunCreate2) {#member-RunCreate2-2}

在运行创建数据上补充可选的 `trace_id` 和 `dotted_order`。

### [`RunUpdate`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/RunUpdate) {#member-RunUpdate-3}

在 LangSmith 的运行更新类型上明确事件、输入，以及可选的追踪 ID 和顺序字段。

### [`TracePolicy`](https://reference.langchain.com/javascript/langchain-core/tracers/tracer_langchain/TracePolicy) {#member-TracePolicy-4}

转换 `LangChainTracer` 为一次运行发送到 LangSmith 的数据。应用执行时使用的值不变，其他回调处理器（包括 `streamEvents()`）也仍然收到原始输入和输出。处理器按引用接收将要记录的值，不得修改它们。

## 变量 {#variables}

### `OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS` {#member-OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS-0}

`OVERRIDABLE_LANGSMITH_INHERITABLE_METADATA_KEYS: Set<string>`

此 [`Set`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set) 中的键总是从 `tracerInheritableMetadata` 继承，即使运行已给这些键赋值。这样，嵌套上下文（例如父代理调用的子代理）便可覆盖祖先上下文设置的、仅用于 LangSmith 追踪的元数据。此集合应尽可能小：这些键不受默认的「先写入者优先」规则保护，始终以最近一层的追踪配置为准。只应把 LangSmith 追踪记录专用的键加入此集合。
